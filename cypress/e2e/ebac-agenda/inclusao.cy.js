/// <reference types="cypress" />

describe('Testes para inclusão de contato', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })
        it('Deve adicionar um contato a lista', () => {
            cy.get('[type="text"]').type('Will Viana')
            cy.get('[type="email"]').type('willvia16@gmail.com')
            cy.get('[type="tel"]').type('99999-9999')
            cy.get('.adicionar').click()
        })
})