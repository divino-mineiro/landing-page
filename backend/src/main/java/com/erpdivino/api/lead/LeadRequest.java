package com.erpdivino.api.lead;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record LeadRequest(
        @NotBlank(message = "Informe seu nome.")
        @Size(min = 2, max = 120, message = "Nome deve ter entre 2 e 120 caracteres.")
        String name,

        @NotBlank(message = "Informe seu e-mail.")
        @Email(message = "E-mail inválido.")
        @Size(max = 160, message = "E-mail muito longo.")
        String email,

        @NotBlank(message = "Informe seu WhatsApp.")
        @Pattern(regexp = "^[0-9()+\\-\\s]{10,20}$", message = "WhatsApp inválido. Use DDD + número.")
        String phone,

        @NotBlank(message = "Informe o nome da empresa.")
        @Size(max = 120, message = "Nome da empresa muito longo.")
        String company,

        @NotBlank(message = "Selecione o tamanho da equipe.")
        @Size(max = 40) String companySize,

        @NotBlank(message = "Selecione o segmento.")
        @Size(max = 60) String segment,

        @Size(max = 60) String currentSystem,

        @Size(max = 40) String monthlyRevenue,

        /** "trial" (teste grátis) ou "demo" (demonstração). */
        @Pattern(regexp = "^(trial|demo)$", message = "Opção inválida.")
        String intent,

        @Size(max = 1000, message = "Mensagem muito longa (máx. 1000 caracteres).")
        String message,

        /** Honeypot: humanos não veem este campo. */
        String website,

        String turnstileToken
) {
    public String intentOrDefault() {
        return intent == null || intent.isBlank() ? "demo" : intent;
    }

    /** Telefone só com dígitos e com pelo menos 10 deles (DDD + número). */
    public String phoneDigits() {
        return phone == null ? "" : phone.replaceAll("\\D", "");
    }
}
