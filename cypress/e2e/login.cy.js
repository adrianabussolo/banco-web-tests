describe('Login', () => {
  it('Login com dados válidos deve permitir entrada no sistema', () => {
    //Arrange - preparação
    cy.visit('http://localhost:4000')

    // Act ações
    cy.get('#username').click().type('julio.lima')
    cy.get('#senha').click().type('123456')
    cy.contains('button', 'Entrar').click()

    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })


   it('Login com dados inválidos deve apresentar mensagem de erro', () => {
    //Arrange - preparação
    cy.visit('http://localhost:4000')

    // Act ações
    cy.get('#username').click().type('julio.lima')
    cy.get('#senha').click().type('22')
    cy.contains('button', 'Entrar').click()

    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    cy.get('.toast').should('have.text', 'Erro no login. Tente novamente.')
  })
})