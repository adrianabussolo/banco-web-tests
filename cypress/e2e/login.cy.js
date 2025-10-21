
describe('Login', () => {
beforeEach(() => {
  //Arrange - preparação
 cy.visit('/')

})


  it('Login com dados válidos deve permitir entrada no sistema', () => {
      cy.fazerLoginComCredenciaisValidas()
    
    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    //cy.contains('h4', 'Realizar Transferencia').should('be.visible')   
  })
    
  it('Login com dados inválidos deve apresentar mensagem de erro', () => {
       
    // Act ações
     //cy.get('credenciais').then(credenciais => {
    cy.fazerLoginComCredenciaisInvalidas()
   
    //Assert - procure o h4 que tenha o texto 'Realizar Transferência' e qdo ele encontrar, fique visivel
    
    cy.verificarMensagemNoToast('Erro no login. Tente novamente.')
})
})
  
 
