// verify schedule page frontend

describe('CTMS Schedule Interview Page - Frontend UI Test', () => {
  beforeEach(() => {
    // Visit login page
    cy.visit('http://localhost:5173/login', { timeout: 20000 });

    // Login with valid HR credentials
    cy.get('input[name="email"]').type('gamagerecruiters@hr.gamagerecruiters.lk');
    cy.get('input[name="password"]').type('gamagerecruiters'); // test password
    cy.contains('button', 'Login').click();

    //  Wait until dashboard loads
    cy.url({ timeout: 20000 }).should('include', '/hr/dashboard');

    //  Click sidebar “Schedule Interview” option
    cy.contains('Schedule Interview').click();

    // Verify navigation to schedule interview page
    cy.url({ timeout: 20000 }).should('include', '/hr/schedule-interview');
  });

  it('should display all schedule interview form elements correctly', () => {
    //Display Schedule Interview heading
    cy.contains('h2', 'Schedule Interview').should('be.visible');

    // Info message when no candidates available
    cy.contains('No new candidates available').should('be.visible');
    cy.contains('Add a new candidate first').should('be.visible');

    // Candidate dropdown
    cy.get('select').first().should('be.visible');

    // Date input
    cy.contains('Interview Date').parent().find('input').should('be.visible');

    // Time input
    cy.contains('Interview Time').parent().find('input').should('be.visible');

    // Interview Type dropdown
    cy.contains('Interview Type').parent().find('select').should('be.visible');

    // Interviewers input
    cy.get('input[placeholder*="e.g."]').should('be.visible');

    // Meeting link input
    cy.get('input[placeholder*="https://"]').should('be.visible');

    // Schedule Interview button
    cy.contains('button', 'Schedule Interview')
      .should('be.visible')
      .and('be.enabled');
  });

  it('should show correct sidebar navigation items', () => {
    cy.contains('Add Candidate').should('be.visible');
    cy.contains('Schedule Interview').should('be.visible');
    cy.contains('Manage Interviews').should('be.visible');
    cy.contains('View Candidates').should('be.visible');
  });

  it('should show logged-in HR name and logout option', () => {
    cy.contains('Welcome, gamagerecruiters').should('be.visible');
    cy.contains('Logout').should('be.visible');
  });
});
