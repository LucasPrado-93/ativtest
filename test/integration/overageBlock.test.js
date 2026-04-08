const db = require("../../src/database/fakeDB");

const CreditService = require("../../src/services/CreditService");
const UsageService = require("../../src/services/UsageService");

beforeEach(() => {
  // Limpe os dados do banco fake antes de cada teste
  // (users e plans)
  db.users.clear();
  db.plans.clear();
});

describe("Integration - Overage Block", () => {
  test("deve bloquear o usuário quando atingir -100 créditos", () => {
    // Cenário: Usuário com poucos créditos (5), plano permite overage.
    // Cada "REPORT" consome 10 créditos. Vamos consumir até o usuário ser bloqueado (quando <= -100).
    // Isso simula uso excessivo até o bloqueio automático.
    const creditService = new CreditService();
    const usageService = new UsageService(creditService);
    const user = { id: "u1", credits: 5, isBlocked: false };
    const plan = { overageAllowed: true };
    while (!user.isBlocked) {
      usageService.registerUsage(user, 'REPORT', plan);
    }
    expect(user.isBlocked).toBe(true);
    expect(user.credits).toBeLessThanOrEqual(-100);
  });
});