CREATE DATABASE IF NOT EXISTS bdclinicavet;
USE bdclinicavet;

CREATE TABLE IF NOT EXISTS animais (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  especie VARCHAR(50) NOT NULL,
  raca VARCHAR(50) NOT NULL,
  idade INT NOT NULL,
  tutor VARCHAR(100) NOT NULL,
  telefone VARCHAR(20) NOT NULL
);

INSERT INTO animais (nome, especie, raca, idade, tutor, telefone) VALUES
('Thor', 'Cachorro', 'Labrador', 4, 'Maria Silva', '(11) 99999-1111'),
('Mia', 'Gato', 'Siamês', 2, 'João Souza', '(11) 98888-2222'),
('Bidu', 'Cachorro', 'Vira-lata', 7, 'Ana Costa', '(11) 97777-3333');