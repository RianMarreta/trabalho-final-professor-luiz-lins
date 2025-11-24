describe('Testa botão e mensagem', () => {
  it('Carrega a mensagem ao clicar', () => {
    cy.visit('http://localhost:3000'); // endereço do seu site

    cy.contains('Iniciar').click(); // <-- TEXTO DO BOTÃO

    cy.get('#msg').should('contain', 'Conexão realizada. Sistema funcionando corretamente!'); // <-- MENSAGEM ATUAL
  });
});
