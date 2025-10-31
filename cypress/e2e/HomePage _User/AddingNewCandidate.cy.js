// Simple Frontend UI Test for Add Candidate Page

describe('Add Candidate - Simple Frontend Test', () => {
  beforeEach(() => {
    // Login
    cy.visit('http://localhost:5173/login');
    cy.get('input[name="email"]').type('gamagerecruiters@hr.gamagerecruiters.lk');
    cy.get('input[name="password"]').type('gamagerecruiters');
    cy.contains('button', 'Login').click();

    // Go to Add Candidate
    cy.contains('Add Candidate').click();
    cy.url().should('include', '/hr/add-candidate');
  });

  it('should show all form fields', () => {
    cy.contains('Add New Candidate').should('be.visible');

    cy.get('input[placeholder="Enter first name"]').should('be.visible');
    cy.get('input[placeholder="Enter last name"]').should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[placeholder="Enter 10-digit phone number"]').should('be.visible');
    cy.contains('button', 'Scan').should('be.visible');

    cy.contains('Position').should('be.visible');
    cy.contains('Source').should('be.visible');
    // Buttons
    cy.contains('button', 'Scan').should('be.visible');
    cy.contains('button', 'Add Candidate to System').should('be.visible');
  
    cy.get('textarea').should('be.visible');
    cy.contains('button', 'Add Candidate to System').should('be.visible');
  });

  it('should show sidebar and user info', () => {
    cy.contains('Welcome, gamagerecruiters').should('be.visible');
    cy.contains('Logout').should('be.visible');
    cy.contains('HR Dashboard').should('be.visible');
    cy.contains('Add Candidate').should('be.visible');
    cy.contains('Schedule Interview').should('be.visible');
  });
});


