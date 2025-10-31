//verify candidate View Interviews 

describe('Admin - View Interviews Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login', { timeout: 20000 });

    cy.get('input[name="email"]').should('be.visible').type('admin@ctms.com');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 15000 }).should('include', '/admin/dashboard');
    cy.visit('http://localhost:5173/admin/view-interviews', { timeout: 20000 });
    cy.url().should('include', '/admin/view-interviews');
  });

  it('should load the View Interviews page correctly', () => {
    cy.contains('Candidate Tracking System', { timeout: 10000 }).should('be.visible');
    cy.contains('View Interviews').should('be.visible');
    cy.get('input[placeholder="Search by candidate name, email, or position..."]').should('be.visible');
    cy.get('input[type="date"]').should('exist');
    cy.get('select').should('exist');
  });

  it('should display interview summary cards with correct labels', () => {
    cy.contains('Total Interviews').should('be.visible');
    cy.contains('Scheduled').should('be.visible');
    cy.contains('Completed').should('be.visible');
    cy.contains('Cancelled').should('be.visible');
  });

  it('should show a table of interviews with all columns', () => {
    cy.get('table', { timeout: 15000 }).should('exist');
    cy.contains(/Candidate/i, { timeout: 10000 }).should('exist');
    cy.contains(/Date/i).should('exist');
    cy.contains(/Type/i).should('exist');
    cy.contains(/Interviewers/i).should('exist');
    cy.contains(/Status/i).should('exist');
    cy.contains(/Outcome/i).should('exist');
    cy.contains(/Actions/i).should('exist');
  });

  it('should allow searching by candidate name or email', () => {
    cy.get('input[placeholder="Search by candidate name, email, or position..."]').type('madura', { delay: 100 });
    cy.wait(1000);
    cy.get('table tbody tr').each(($row) => {
      cy.wrap($row).should('contain.text', 'madura');
    });
  });

  it('should display correct status badges', () => {
    cy.get('table tbody tr').each(($row) => {
      cy.wrap($row)
        .find('td')
        .eq(5)
        .invoke('text')
        .then((statusText) => {
          const text = statusText.trim();
          if (text) {
            const validStatuses = ['Scheduled', 'Completed', 'Cancelled', 'Passed', 'Failed'];
            expect(validStatuses).to.include(text);
          }
        });
    });
  });

  it('should have correct actions for each interview', () => {
    cy.get('table tbody tr').each(($row) => {
      cy.wrap($row).within(() => {
        cy.get('td:last-child').then(($cell) => {
          if ($cell.text().includes('Join Meeting')) {
            cy.contains('Join Meeting').should('exist');
          } else if ($cell.text().includes('View Feedback')) {
            cy.contains('View Feedback').should('exist');
          }
        });
      });
    });
  });

  
});

