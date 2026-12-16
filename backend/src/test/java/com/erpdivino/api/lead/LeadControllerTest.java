package com.erpdivino.api.lead;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.erpdivino.api.AppProperties;
import com.erpdivino.api.security.RateLimiter;
import com.erpdivino.api.security.TurnstileVerifier;
import com.erpdivino.api.web.ApiExceptionHandler;
import com.erpdivino.api.web.WebConfig;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.web.servlet.WebMvcAutoConfiguration;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(LeadController.class)
@Import({LeadService.class, RateLimiter.class, TurnstileVerifier.class, ApiExceptionHandler.class, WebConfig.class})
@EnableConfigurationProperties(AppProperties.class)
@TestPropertySource(properties = {
        "app.cors-allowed-origins=https://erpdivino.com.br",
        "app.turnstile-secret=",
        "app.leads-per-minute-per-ip=2"
})
class LeadControllerTest {

    @Autowired MockMvc mvc;
    @MockitoBean LeadRepository repo;

    static final String VALID = """
            {"name":"Maria Souza","email":"Maria@Empresa.com.br","phone":"(11) 98765-4321",
             "company":"Padaria Pão Bom","companySize":"6 a 20 pessoas","segment":"Alimentação",
             "currentSystem":"Planilha / caderno","monthlyRevenue":"R$ 30 a 100 mil/mês","intent":"trial",
             "message":"","website":""}
            """;

    @Test
    void salvaLeadValido() throws Exception {
        mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON).content(VALID)
                        .header("CF-Connecting-IP", "200.1.1.1").header("CF-IPCountry", "BR"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists());
        ArgumentCaptor<Lead> saved = ArgumentCaptor.forClass(Lead.class);
        verify(repo).save(saved.capture());
        org.assertj.core.api.Assertions.assertThat(saved.getValue().getIntent()).isEqualTo("trial");
        org.assertj.core.api.Assertions.assertThat(saved.getValue().getSegment()).isEqualTo("Alimentação");
        org.assertj.core.api.Assertions.assertThat(saved.getValue().getPhone()).isEqualTo("11987654321");
        org.assertj.core.api.Assertions.assertThat(saved.getValue().getCountry()).isEqualTo("BR");
    }

    @Test
    void exigeSegmentoEPorteERejeitaIntencaoInvalida() throws Exception {
        mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON)
                        .content(VALID.replace("\"segment\":\"Alimentação\"", "\"segment\":\"\"")
                                .replace("\"companySize\":\"6 a 20 pessoas\"", "\"companySize\":\"\"")
                                .replace("\"intent\":\"trial\"", "\"intent\":\"hack\""))
                        .header("CF-Connecting-IP", "200.1.1.9"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fields.segment").value("Selecione o segmento."))
                .andExpect(jsonPath("$.fields.companySize").value("Selecione o tamanho da equipe."))
                .andExpect(jsonPath("$.fields.intent").value("Opção inválida."));
        verify(repo, never()).save(any());
    }

    @Test
    void rejeitaCamposInvalidos() throws Exception {
        mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"\",\"email\":\"x\",\"phone\":\"12\",\"company\":\"\"}")
                        .header("CF-Connecting-IP", "200.1.1.2"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fields.email").value("E-mail inválido."))
                .andExpect(jsonPath("$.fields.name").exists());
        verify(repo, never()).save(any());
    }

    @Test
    void honeypotFingeSucessoESemSalvar() throws Exception {
        mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON)
                        .content(VALID.replace("\"website\":\"\"", "\"website\":\"http://spam\""))
                        .header("CF-Connecting-IP", "200.1.1.3"))
                .andExpect(status().isAccepted());
        verify(repo, never()).save(any());
    }

    @Test
    void limitaPorIp() throws Exception {
        for (int i = 0; i < 2; i++) {
            mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON).content(VALID)
                    .header("CF-Connecting-IP", "200.1.1.4")).andExpect(status().isCreated());
        }
        mvc.perform(post("/api/leads").contentType(MediaType.APPLICATION_JSON).content(VALID)
                        .header("CF-Connecting-IP", "200.1.1.4"))
                .andExpect(status().isTooManyRequests());
    }

    @Test
    void corsSoParaOrigemPermitida() throws Exception {
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options("/api/leads")
                        .header("Origin", "https://site-estranho.com")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isForbidden());
    }
}
