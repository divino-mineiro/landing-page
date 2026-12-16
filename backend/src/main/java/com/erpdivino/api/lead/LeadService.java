package com.erpdivino.api.lead;

import com.erpdivino.api.security.RateLimiter;
import com.erpdivino.api.security.TurnstileVerifier;
import com.erpdivino.api.web.ApiException;
import com.erpdivino.api.web.ClientInfo;
import java.util.Optional;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LeadService {
    private static final Logger log = LoggerFactory.getLogger(LeadService.class);

    private final LeadRepository repo;
    private final RateLimiter rateLimiter;
    private final TurnstileVerifier turnstile;

    public LeadService(LeadRepository repo, RateLimiter rateLimiter, TurnstileVerifier turnstile) {
        this.repo = repo;
        this.rateLimiter = rateLimiter;
        this.turnstile = turnstile;
    }

    /** @return id do lead salvo, ou vazio se foi descartado como bot (honeypot). */
    @Transactional
    public Optional<UUID> create(LeadRequest req, ClientInfo client) {
        if (!rateLimiter.tryAcquire(client.ip())) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Muitas tentativas. Aguarde um minuto.");
        }
        if (req.website() != null && !req.website().isBlank()) {
            log.info("Lead descartado pelo honeypot (ip={})", client.ip());
            return Optional.empty();
        }
        String digits = req.phoneDigits();
        if (digits.length() < 10 || digits.length() > 13) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "WhatsApp inválido. Use DDD + número.");
        }
        if (!turnstile.verify(req.turnstileToken(), client.ip())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Não conseguimos confirmar que você não é um robô. Tente de novo.");
        }

        Lead lead = new Lead(
                req.name().trim(),
                req.email().trim().toLowerCase(),
                digits,
                req.company().trim(),
                blankToNull(req.companySize()),
                blankToNull(req.message()),
                client.ip(),
                client.country(),
                client.userAgent(),
                req.intentOrDefault(),
                blankToNull(req.segment()),
                blankToNull(req.currentSystem()),
                blankToNull(req.monthlyRevenue()));
        repo.save(lead);
        log.info("Novo lead {} ({}, {})", lead.getId(), lead.getCompany(), lead.getIntent());
        return Optional.of(lead.getId());
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}
