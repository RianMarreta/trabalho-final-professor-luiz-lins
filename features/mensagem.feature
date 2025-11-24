Feature: Obter mensagem do backend
  Scenario: Usuário recebe mensagem
    Given que o servidor está rodando
    When eu faço GET /api/mensagem
    Then devo receber a mensagem "Olá do backend!" 