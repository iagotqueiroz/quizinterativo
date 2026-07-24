CREATE DATABASE IF NOT EXISTS quiz_fitness CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE quiz_fitness;
CREATE TABLE IF NOT EXISTS leads_quiz (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  email VARCHAR(180) NULL,
  sexo VARCHAR(20), faixa_idade VARCHAR(20), fisico_atual VARCHAR(40), tempo_necessidade VARCHAR(40),
  ponto_partida VARCHAR(60), energia VARCHAR(40), alimentacao VARCHAR(80), objetivo VARCHAR(80),
  principal_obstaculo VARCHAR(80), tempo_disponivel VARCHAR(40), intencao_inicio VARCHAR(60),
  nivel_diagnostico VARCHAR(80) NOT NULL, resultado JSON NOT NULL, respostas_json JSON NOT NULL,
  origem VARCHAR(255), utm_source VARCHAR(120), utm_medium VARCHAR(120), utm_campaign VARCHAR(120), utm_content VARCHAR(120), utm_term VARCHAR(120),
  contatado TINYINT(1) NOT NULL DEFAULT 0,
  data_contato TIMESTAMP NULL,
  ip VARCHAR(45), user_agent VARCHAR(255), data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_data (data_criacao), INDEX idx_diag (nivel_diagnostico), INDEX idx_tel (telefone), INDEX idx_email (email), INDEX idx_contatado (contatado)
);

-- Execute este bloco somente se você já criou a tabela antes desta atualização.
-- ALTER TABLE leads_quiz
--   ADD COLUMN contatado TINYINT(1) NOT NULL DEFAULT 0 AFTER utm_term,
--   ADD COLUMN data_contato TIMESTAMP NULL AFTER contatado,
--   ADD INDEX idx_contatado (contatado);
