ALTER TABLE leads
    ADD COLUMN intent          VARCHAR(10)  NOT NULL DEFAULT 'demo',
    ADD COLUMN segment         VARCHAR(60),
    ADD COLUMN current_system  VARCHAR(60),
    ADD COLUMN monthly_revenue VARCHAR(40);

CREATE INDEX idx_leads_intent_status ON leads (intent, status);
