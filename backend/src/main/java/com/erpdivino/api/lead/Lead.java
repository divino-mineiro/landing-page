package com.erpdivino.api.lead;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "leads")
public class Lead {
    @Id
    private UUID id;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, length = 120)
    private String company;

    @Column(name = "company_size", length = 40)
    private String companySize;

    @Column(nullable = false, length = 10)
    private String intent = "demo";

    @Column(length = 60)
    private String segment;

    @Column(name = "current_system", length = 60)
    private String currentSystem;

    @Column(name = "monthly_revenue", length = 40)
    private String monthlyRevenue;

    @Column(length = 1000)
    private String message;

    @Column(name = "source_ip", length = 45)
    private String sourceIp;

    @Column(length = 2)
    private String country;

    @Column(name = "user_agent", length = 300)
    private String userAgent;

    @Column(nullable = false, length = 20)
    private String status = "NOVO";

    @Column(name = "created_at", nullable = false)
    private OffsetDateTime createdAt;

    protected Lead() {}

    public Lead(String name, String email, String phone, String company, String companySize, String message,
                String sourceIp, String country, String userAgent) {
        this(name, email, phone, company, companySize, message, sourceIp, country, userAgent, "demo", null, null, null);
    }

    public Lead(String name, String email, String phone, String company, String companySize, String message,
                String sourceIp, String country, String userAgent,
                String intent, String segment, String currentSystem, String monthlyRevenue) {
        this.intent = intent;
        this.segment = segment;
        this.currentSystem = currentSystem;
        this.monthlyRevenue = monthlyRevenue;
        this.id = UUID.randomUUID();
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.company = company;
        this.companySize = companySize;
        this.message = message;
        this.sourceIp = sourceIp;
        this.country = country;
        this.userAgent = userAgent;
        this.createdAt = OffsetDateTime.now();
    }

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getCompany() { return company; }
    public String getCompanySize() { return companySize; }
    public String getMessage() { return message; }
    public String getIntent() { return intent; }
    public String getSegment() { return segment; }
    public String getCurrentSystem() { return currentSystem; }
    public String getMonthlyRevenue() { return monthlyRevenue; }
    public String getSourceIp() { return sourceIp; }
    public String getCountry() { return country; }
    public String getUserAgent() { return userAgent; }
    public String getStatus() { return status; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
}
