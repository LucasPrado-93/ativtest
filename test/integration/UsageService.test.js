const UsageService = require("../../src/services/UsageService");

describe("UsageService", () => {
  let creditServiceMock;
  let service;
  let user;
  let plan;

  beforeEach(() => {
    // Usamos um "mock" (versão falsa) do CreditService para testar o UsageService sem depender do real.
    // Isso permite verificar se o método correto é chamado, sem afetar créditos reais.
    creditServiceMock = { consumeCredits: jest.fn() }; // jest.fn() cria uma função falsa que podemos verificar
    service = new UsageService(creditServiceMock);
    user = { id: "1" };
    plan = {};
  });

  test("Deve chamar o serviço de crédito com custo de REPORT", () => {
    // Cenário: Registrar um "REPORT" deve consumir 10 créditos.
    // Verificamos se o mock foi chamado com os parâmetros corretos.
    service.registerUsage(user, "REPORT", plan);
    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(user, 10, plan);
  });

  test("Deve chamar o serviço de crédito com custo de EXPORT", () => {
    // Cenário: Registrar um "EXPORT" deve consumir 25 créditos.
    // Verificamos se o mock foi chamado com os parâmetros corretos.
    service.registerUsage(user, "EXPORT", plan);
    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(user, 25, plan);
  });

  test("Deve registrar o uso", () => {
    // Cenário: Registrar qualquer uso válido deve adicionar um log interno.
    // Verificamos se a lista de logs aumentou.
    service.registerUsage(user, "REPORT", plan);
    expect(service.logs.length).toBe(1);
  });

  test("Deve lançar erro para ação inválida", () => {
    // Cenário: Tentar registrar uma ação que não existe deve lançar erro.
    // Isso impede usos incorretos do sistema.
    expect(() => service.registerUsage(user, "INVALID", plan)).toThrow("Invalid action");
  });
});