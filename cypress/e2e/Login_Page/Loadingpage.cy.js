//Verify Login Page Loads Properly
describe('Login Page UI', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/') 
  });

  it('should display all UI elements', () => {
    cy.contains('Login').should('be.visible')
    cy.get('input[placeholder="Enter your email"]').should('be.visible')
    cy.get('input[placeholder="Enter your password"]').should('be.visible')
    cy.contains('button', 'Login').should('be.visible')
    cy.contains('Welcome Back!').should('be.visible')
  });
});



