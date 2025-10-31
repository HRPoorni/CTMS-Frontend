//Verify Admin Dashboard Manage Candidates Page 

describe('Admin Dashboard - Manage Candidates (Frontend Only)', () => {
  const adminEmail = 'admin@ctms.com';
  const adminPassword = 'admin123';

  beforeEach(() => {
    cy.visit('http://localhost:5173/login', { timeout: 20000 });

    // Login
    cy.get('input[name="email"]').should('be.visible').type('admin@ctms.com');
    cy.get('input[name="password"]').should('be.visible').type('admin123');
    cy.get('button[type="submit"]').should('be.visible').click();

    // Wait until dashboard fully loads
    cy.url({ timeout: 15000 }).should('include', '/admin/dashboard');

    // Navigate to Manage Candidate
    cy.visit('http://localhost:5173/admin/manage-candidate', { timeout: 20000 });
    cy.url({ timeout: 15000 }).should('include', '/admin/manage-candidate');

    // Wait for table rows to render
    cy.get('table tbody tr', { timeout: 15000 }).should('exist');
  });


  // Verify at least one row
  it('should display at least one candidate row', () => {
    cy.get('table tbody tr').should('have.length.at.least', 1);
  });

  

  // Verify search works 
  it('should allow searching by candidate name or email', () => {
    cy.get('input[placeholder*="Search"]').should('be.visible').type('shehan', { delay: 100 });
    cy.wait(1000);
    cy.get('table tbody tr').each($row => {
      cy.wrap($row).invoke('text').should('match', /shehan/i);
    });
  });

  // Verify actions exist (uses last table cell)
  it('should have correct actions for each candidate', () => {
    cy.get('table tbody tr').each($row => {
      cy.wrap($row).find('td').eq(5).within(() => {
        cy.contains('View Details').should('exist');
        cy.contains('Update').should('exist');
        cy.contains('Delete').should('exist');
      });
    });
  });
});
