// Verify Required Field Validation

describe ('Login page required field validation',()=>{
    beforeEach (()=>{
        cy.visit ('http://localhost:5173')
})

it('should show validation when fields are empty', () => {
  cy.contains('button', 'Login').click()
  cy.contains('Email is required').should('be.visible') 
});
});