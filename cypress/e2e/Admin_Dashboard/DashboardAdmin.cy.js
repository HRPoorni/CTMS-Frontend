//Verify Admin Dashboard Functionality

describe('Candidate Tracking System - Dashboard', () => {

  beforeEach(() => {
    //  Visit Login Page
    cy.visit('http://localhost:5173/login');

    // Enter login credentials
    cy.get('input[name="email"]').should('be.visible').type('admin@ctms.com');
    cy.get('input[name="password"]').should('be.visible').type('admin123');

    // Submit the login form
    cy.get('button[type="submit"]').click();

    // Wait until redirected to Dashboard
    cy.url({ timeout: 10000 }).should('include', '/admin/dashboard');
    cy.contains('Welcome, Admin', { timeout: 10000 }).should('be.visible');
  });

  // Verify Dashboard UI Elements
  it('should display dashboard with correct elements', () => {
    // App Title
    cy.contains('Candidate Tracking System').should('be.visible');

    // HR Personnel Section
    cy.contains('Recent HR Personnel').should('be.visible');
    cy.contains('View All HRs').should('be.visible');

    // Verify some HR entries (text-based)
    cy.contains('Amaya').should('be.visible');
    cy.contains('amaya@hr.com').should('be.visible');
    cy.contains('Jane HR').should('be.visible');
    cy.contains('Yoonus Anees').should('be.visible');

    //Quick Actions section
    cy.contains('Quick Actions').should('be.visible');
    cy.contains('Add New HR').should('be.visible');
    cy.contains('View All Interviews').should('be.visible');
  });

  //Sidebar Navigation
  it('should navigate using sidebar links', () => {
    cy.contains('Create HR').click();
    cy.url().should('include', '/admin/create-hr');
    cy.go('back');

    cy.contains('Manage HR').click();
    cy.url().should('include', '/admin/manage-hr');
    cy.go('back');

    cy.contains('View Interviews').click();
    cy.url().should('include', '/admin/view-interviews');
    cy.go('back');
  });

  //Quick Action Buttons
  it('should trigger quick actions correctly', () => {
    cy.contains('Add New HR').click();
    cy.url().should('include', '/admin/create-hr');
    cy.go('back');

    cy.contains('View All Interviews').click();
    cy.url().should('include', '/admin/view-interviews');
  });

  //Logout Functionality
  it('should logout successfully', () => {
    cy.contains('Logout').click();
    cy.url().should('eq', 'http://localhost:5173/'); // Use eq for exact match
  });
});
