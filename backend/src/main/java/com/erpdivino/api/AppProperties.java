package com.erpdivino.api;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public record AppProperties(List<String> corsAllowedOrigins, String turnstileSecret, int leadsPerMinutePerIp) {
    public AppProperties {
        corsAllowedOrigins = corsAllowedOrigins == null ? List.of() : corsAllowedOrigins.stream().map(String::trim).filter(s -> !s.isEmpty()).toList();
        turnstileSecret = turnstileSecret == null ? "" : turnstileSecret.trim();
        if (leadsPerMinutePerIp <= 0) leadsPerMinutePerIp = 5;
    }
}
