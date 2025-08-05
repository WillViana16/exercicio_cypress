/// <reference types="cypress" />

describe('Testes para remover um contato', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })
        it('Deve remover um contato da lista', () => {            
            cy.get('button[class=delete]').first().click()
        })
})