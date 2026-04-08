const db = require("../../src/database/fakeDB");

const PlanService = require("../../src/services/PlanService");

beforeEach(() => {
  // Limpe os dados do banco fake antes de cada teste
  // (users e plans)
  db.users.clear();
  db.plans.clear();
});

describe("Integration - Monthly Reset", () => {
  test("deve resetar os créditos e desbloquear o usuário", () => {
    // Cenário: Usuário bloqueado com créditos negativos (simulando fim do mês).
    // O reset mensal deve restaurar os créditos para o plano e desbloquear.
    const planService = new PlanService();
    const user = { id: "u1", credits: -120, isBlocked: true };
    const plan = { monthlyCredits: 100 };
    planService.applyMonthlyReset(user, plan);
    expect(user.credits).toBe(100);
    expect(user.isBlocked).toBe(false);
  });
});