//verify Manage HR Page Loads and Displays Data

describe('Admin Dashboard - Manage HR Page', () => {
  const admin = {
    email: 'admin@ctms.com',
    password: 'admin123',
  };

  beforeEach(() => {
    cy.visit('http://localhost:5173/login');

    //Use actual placeholders from your page
    cy.get('input[placeholder="Enter your email"]').should('exist').type(admin.email);
    cy.get('input[placeholder="Enter your password"]').should('exist').type(admin.password);

    //Click login safely
    cy.get('button').contains(/login/i).click();

    //Wait for redirect 
    cy.wait(2000);
    cy.window().then((win) => {
      const token = win.localStorage.getItem('token');
      cy.log('Token:', token);
      expect(token, 'JWT token must exist').to.exist;
    });

    //navigate to Manage HR if redirect fails
    cy.visit('http://localhost:5173/admin/manage-hr');
  });

  it('should display HR table with data', () => {
    cy.contains('Full Name').should('exist');
    cy.contains('Email').should('exist');
    cy.contains('Role').should('exist');
    cy.contains('Actions').should('exist');
    cy.get('table tbody tr').should('have.length.greaterThan', 0);
  });
});
