describe('Testes da página inicial', () => {

    beforeEach(() => {
        cy.visit('https://www.venturus.org.br/')
    })

    it('Encontar o Fomulário', () => {

        cy.get('#form-principal')
            .should('be.visible')

    })

    it('Preencher e enviar formulário', () => {

        cy.get('#form-principal')
            .should('be.visible')
        
        cy.get('[name="nome"]')
            .type('Usuário')
        
        cy.get('[name="email-corporativo"]')
            .type('usuario@venturus.com.br')

        cy.get('[name="telefone"]')
            .type('+5592900000000')
        
        cy.get('[name="cargo"]')
            .select('Outros')
        
        cy.get('[name="empresa"]')
            .type('Venturus')
        
        cy.get('[name="tamanho-da-empresa"]')
            .select('Grande (250 ou mais)')

        cy.get('[name="mercado"]')
            .select('Tecnologia')

        cy.get('[name="motivo-do-contato"]')
            .select('Outro motivo')

        cy.get('[name="Servi-os-de-Interesse"]')
            .select('Outros')

        cy.get(':nth-child(2) > .radio_label > [name="preferencia-de-contato"]')
            .click()

        cy.get('[name="mensagem"]')
            .type('Olá Venturus, isso aqui é só um teste.')

        cy.get('#w-node-a9506752-f280-e5bd-1d81-a525a21a9d2c-a21a9ca7 > .button_wrap > .g_clickable_wrap > .g_clickable_btn')
            .should('be.enabled')
            .click()
    })

})