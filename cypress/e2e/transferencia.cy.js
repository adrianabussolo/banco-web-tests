describe('Transferencias', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.fazerLoginComCredenciaisValidas()
    })

    it('Deve transferir quando informo dados e valor validos', () => {
        //Action
        cy.realizarTransferencia('Maria Oliveira', 'João da Silva', '11')

        ///Assert
        cy.verificarMensagemNoToast('Transferência realizada!')     
      
})

 it('Deve apresentar erro quando tentar transferir mais que 5 mil sem token', () => {
        // Action
        cy.realizarTransferencia('Maria Oliveira', 'João da Silva', '6000')

        // Assert
        cy.verificarMensagemNoToast('Autenticação necessária para transferências acima de R$5.000,00.')
})
     })

