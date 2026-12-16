CREATE TABLE leads (
    id            UUID PRIMARY KEY,
    name          VARCHAR(120)  NOT NULL,
    email         VARCHAR(160)  NOT NULL,
    phone         VARCHAR(20)   NOT NULL,
    company       VARCHAR(120)  NOT NULL,
    company_size  VARCHAR(40),
    message       VARCHAR(1000),
    source_ip     VARCHAR(45),
    country       VARCHAR(2),
    user_agent    VARCHAR(300),
    status        VARCHAR(20)   NOT NULL DEFAULT 'NOVO',
    created_at    TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE INDEX idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX idx_leads_email ON leads (lower(email));
