package com.erpdivino.api.lead;

import com.erpdivino.api.web.ClientInfo;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/leads")
public class LeadController {
    private final LeadService service;

    public LeadController(LeadService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody LeadRequest req, HttpServletRequest http) {
        return service.create(req, ClientInfo.from(http))
                .<ResponseEntity<Map<String, Object>>>map(id -> ResponseEntity.status(HttpStatus.CREATED).body(Map.of("id", id)))
                // bot do honeypot recebe "sucesso" para não perceber que foi barrado
                .orElseGet(() -> ResponseEntity.status(HttpStatus.ACCEPTED).body(Map.of()));
    }
}
