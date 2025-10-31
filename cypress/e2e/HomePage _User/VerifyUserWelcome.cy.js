// Verify user welcome message and logout button

describe('User Welcome Message & Logout Button (Frontend-Only)', () => {
  beforeEach(() => {
    // Step 1: Visit login page and login
    cy.visit('http://localhost:5173/login')
    cy.get('input[name="email"]').type('gamagerecruiters@hr.gamagerecruiters.lk')
    cy.get('input[name="password"]').type('gamagerecruiters')
    cy.get('button').contains('Login').click()
    
    // Ensure dashboard loaded
    cy.url({ timeout: 15000 }).should('include', '/hr/dashboard')
  })

  it('should display the welcome message and logout button', () => {
    // Step 2: Verify welcome message
    cy.contains('Welcome, gamagerecruiters', { timeout: 10000 })
      .should('be.visible')

    // Step 3: Verify logout button exists and is visible
    cy.contains('Logout', { timeout: 10000 })
      .should('be.visible')
      .and('be.enabled')
  })

  it('should logout and navigate back to login page', () => {
    // Step 4: Click the logout button
    cy.contains('Logout', { timeout: 10000 }).click()

    // Step 5: Assert navigation back to login page
    cy.url({ timeout: 10000 }).should('include', 'http://localhost:5173/')

    // Optional: Assert login form exists
    cy.get('input[name="email"]').should('exist')
    cy.get('input[name="password"]').should('exist')
    cy.get('button').contains('Login').should('be.visible')
  })
})
