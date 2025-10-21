
describe('Login', () => {
beforeEach(() => {
  //Arrange - preparação
 cy.visit('/')

})


  it('Login com dados válidos deve permitir entrada no sistema', () => {
      
    // Act ações
    cy.fixture('credenciais').then(credenciais => {
      cy.get('#username').click().type(credenciais.valida.usuario)
      cy.get('#senha').click().type(credenciais.valida.senha)
  })


    cy.contains('button', 'Entrar').click()
  
    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    //cy.contains('h4', 'Realizar Transferencia').should('be.visible')   
  })
  
  
  it('Login com dados inválidos deve apresentar mensagem de erro', () => {
       
    // Act ações
     //cy.get('credenciais').then(credenciais => {
      cy.fixture('credenciais').then(credenciais => {
      cy.visit('/')
      cy.get('#username').click().type(credenciais.invalida.usuario)
      cy.get('#senha').click().type(credenciais.invalida.senha)
   })

    //cy.contains('button', 'Entrar').click()

   

    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    cy.get('.toast').should('have.text', 'Erro no login. Tente novamente.')
})

  })
 
