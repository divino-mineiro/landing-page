package com.erpdivino.api.web;

import jakarta.servlet.http.HttpServletRequest;

/**
 * Dados do visitante. Atrás do Cloudflare (Tunnel ou proxy), o IP real chega em
 * CF-Connecting-IP e o país em CF-IPCountry. Sem Cloudflare, cai no IP da conexão.
 */
public record ClientInfo(String ip, String country, String userAgent) {

    public static ClientInfo from(HttpServletRequest req) {
        String ip = firstNonBlank(req.getHeader("CF-Connecting-IP"), req.getRemoteAddr());
        String country = req.getHeader("CF-IPCountry");
        if (country != null && country.length() != 2) country = null;
        return new ClientInfo(truncate(ip, 45), country, truncate(req.getHeader("User-Agent"), 300));
    }

    private static String firstNonBlank(String a, String b) {
        return a != null && !a.isBlank() ? a.trim() : b;
    }

    private static String truncate(String s, int max) {
        if (s == null) return null;
        return s.length() <= max ? s : s.substring(0, max);
    }
}
