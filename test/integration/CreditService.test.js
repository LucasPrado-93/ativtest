const CreditService = require("../../src/services/CreditService");

describe("CreditService", () => {
  let service;
  let user;
  let plan;

  beforeEach(() => {
    // Crie uma nova instância do serviço antes de cada teste
    service = new CreditService();
    user = {id: 1, credits: 50, isBlocked: false};
    plan = {overageAllowed: true}

    // Defina um usuário padrão com:
    // id: 1
    // credits: 50
    // isBlocked: false

    // Defina um plano padrão que permite overage (saldo negativo)
  });

  test("deve consumir o crédito normalmente", () => {
    // Cenário: Usuário tem 50 créditos, consome 20. Deve ficar com 30.
    // Isso testa o consumo normal quando há saldo suficiente.
    service.consumeCredits(user, 20, plan);
    expect(user.credits).toBe(30);
  });

  test("deve permitir o limite negativo", () => {
    // Cenário: Usuário tem apenas 10 créditos, mas o plano permite overage (saldo negativo).
    // Consome 20 créditos, deve ficar com -10 (negativo, mas permitido).
    user.credits = 10;
    service.consumeCredits(user, 20, plan);
    expect(user.credits).toBe(-10);
  });

  test("deve bloquear o usuário em -100", () => {
    // Cenário: Usuário já tem -90 créditos (próximo do limite).
    // Consome mais 20, chegando a -110, que é menor ou igual a -100, então deve bloquear.
    user.credits = -90;
    service.consumeCredits(user, 20, plan);
    expect(user.isBlocked).toBe(true);
  });

  test("deve lançar erro se estiver bloqueado", () => {
    // Cenário: Usuário está bloqueado (isBlocked = true).
    // Tentar consumir créditos deve lançar um erro, impedindo o uso.
    user.isBlocked = true;
    expect(() => service.consumeCredits(user, 10, plan)).toThrow("Usuário está bloqueado");
  });

  test("should throw if no overage", () => {
    // Cenário: Plano NÃO permite overage (saldo negativo).
    // Usuário tem 5 créditos, tenta consumir 10, deve lançar erro "Saldo insuficiente".
    plan.overageAllowed = false;
    user.credits = 5;
    expect(() => service.consumeCredits(user, 10, plan)).toThrow("Saldo insuficiente");
  });
});