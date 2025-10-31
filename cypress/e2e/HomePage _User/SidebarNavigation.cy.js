//Verify Sidebar Navigation Links

describe('Sidebar Navigation', () => {
  beforeEach(() => {
    // Visit the login page
    cy.visit('http://localhost:5173/login')

    // Enter email and password (adjust input selectors as needed)
    cy.get('input[name="email"]').type('gamagerecruiters@hr.gamagerecruiters.lk')
    cy.get('input[name="password"]').type('gamagerecruiters')

    // Click the Login button
    cy.get('button[type="submit"], button').contains('Login').click()

    // Wait for redirect to dashboard
    cy.url().should('include', '/hr/dashboard')
  })

  it('should navigate to Add Candidate page', () => {
    cy.contains('Add Candidate').click()
    cy.url().should('include', '/hr/add-candidate')
  })

  it('should navigate to Schedule Interview page', () => {
    cy.contains('Schedule Interview').click()
    cy.url().should('include', '/hr/schedule-interview')
  })

  it('should navigate to Manage Interviews page', () => {
    cy.contains('Manage Interviews').click()
    cy.url().should('include', '/interviews')
  })

  it('should navigate to View Candidates page', () => {
    cy.contains('View Candidates').click()
    cy.url().should('include', '/candidates')
  })
})
