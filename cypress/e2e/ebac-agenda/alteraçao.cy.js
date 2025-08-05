/// <reference types="cypress" />

describe('Testes para alteração de contato', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })
        it('Deve alterar um contato da lista', () => {
            cy.get('button[class=edit]').first().click()
            cy.get('[type="text"]').clear()
            cy.get('[type="text"]').type('Editando')
            cy.get('[type="email"]').clear()
            cy.get('[type="email"]').type('email.qualquer@gmail.com')
            cy.get('[type="tel"]').clear()
            cy.get('[type="tel"]').type('12345-6789')
            cy.get('.alterar').click()
        })

        it('Deve cancelar a alteração do contato', () => {
            cy.get('button[class=edit]').first().click()
            cy.get('button[class=cancelar]').click()
        })
})