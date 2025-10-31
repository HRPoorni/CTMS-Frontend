//Verify Email and Password Input Fields Accept Text

describe('Login Page Input Fields', () => {
  beforeEach(() => {
    cy.visit(' http://localhost:5173/')  
  });

  it('should allow user to type in email and password fields', () => {
    cy.get('input[name="email"]').should('exist').type('test@example.com')
      .should('have.value', 'test@example.com')
    cy.get('input[name="password"]').should('exist').type('Password123')
      .should('have.value', 'Password123')
  });
});