
describe('Login', () => {
beforeEach(() => {
  //Arrange - preparação
 cy.visit('http://localhost:4000')
 cy.visit(Cypress.env('URL'))

})


  it('Login com dados válidos deve permitir entrada no sistema', () => {
      
    // Act ações
    cy.fixture('credenciais').then(credenciais => {
      cy.get('#username').click().type(credenciais.valida.usuario)
      cy.get('#senha').click().type(credenciais.valida.senha)

    })

    cy.contains('button', 'Entrar').click()

    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
   
  }),

   it('Login com dados inválidos deve apresentar mensagem de erro', () => {
       
    // Act ações
     cy.fixture('credenciais').then(credenciais => {
      cy.get('#username').click().type(credenciais.invalida.usuario)
      cy.get('#senha').click().type(credenciais.invalida.senha)
    })

    cy.contains('button', 'Entrar').click()

    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    cy.get('.toast').should('have.text', 'Erro no login. Tente novamente.')


  })
})