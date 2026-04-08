const PlanService = require("../../src/services/PlanService");

describe("PlanService", () => {
  test("deve resetar o crédito e desbloquear o usuário", () => {
    // Cenário: Usuário com créditos negativos e bloqueado.
    // O reset mensal deve definir os créditos para o valor do plano e remover o bloqueio.
    const planService = new PlanService();
    const user = { credits: -50, isBlocked: true };
    const plan = { monthlyCredits: 100 };
    planService.applyMonthlyReset(user, plan);
    expect(user.credits).toBe(100);
    expect(user.isBlocked).toBe(false);
  });
});