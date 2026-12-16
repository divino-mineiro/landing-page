package com.erpdivino.api.security;

import com.erpdivino.api.AppProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Duration;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.web.client.RestClient;

/** Valida o token do Cloudflare Turnstile no servidor. */
@Component
public class TurnstileVerifier {
    private static final Logger log = LoggerFactory.getLogger(TurnstileVerifier.class);
    private static final String VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    private final String secret;
    private final RestClient http;

    public TurnstileVerifier(AppProperties props) {
        this.secret = props.turnstileSecret();
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(3));
        factory.setReadTimeout(Duration.ofSeconds(5));
        this.http = RestClient.builder().requestFactory(factory).build();
    }

    public boolean enabled() {
        return !secret.isEmpty();
    }

    public boolean verify(String token, String remoteIp) {
        if (!enabled()) return true;
        if (token == null || token.isBlank()) return false;
        var form = new LinkedMultiValueMap<String, String>();
        form.add("secret", secret);
        form.add("response", token);
        if (remoteIp != null) form.add("remoteip", remoteIp);
        try {
            Result r = http.post().uri(VERIFY_URL)
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(form)
                    .retrieve()
                    .body(Result.class);
            return r != null && r.success();
        } catch (Exception e) {
            log.warn("Falha ao validar Turnstile: {}", e.getMessage());
            return false;
        }
    }

    record Result(boolean success, @JsonProperty("error-codes") java.util.List<String> errorCodes) {}
}
