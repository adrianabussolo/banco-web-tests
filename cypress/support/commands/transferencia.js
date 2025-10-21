Cypress.Commands.add('realizarTransferencia', (contaOrigem, contaDestino, valor) => {
    cy.selecionarOpcaoNaCombobox('conta-origem', contaOrigem)
    cy.selecionarOpcaoNaCombobox('conta-destino', contaDestino)
    cy.get('#valor').click().type(valor)
    cy.contains('button', 'Transferir').click()

})












/*Cypress.Commands.add('fazerLoginComCredenciaisValidas', () => {
   cy.fixture('credenciais').then(credenciais => {
       cy.get('#username').click().type(credenciais.valida.usuario)
       cy.get('#senha').click().type(credenciais.valida.senha)
   })
   cy.contains('button', 'Entrar').click()
})
*/