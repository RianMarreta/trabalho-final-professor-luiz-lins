describe("Teste da interface", () => {
  it("carrega mensagem do backend", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Carregar").click();
    cy.contains("Olá do backend!");
  });
});