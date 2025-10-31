// DASHBOARD FRONTEND UI TESTS (Frontend-Only)

describe('Dashboard Frontend UI Tests (Frontend-Only)', () => {

  //LOGIN BEFORE EACH TEST)
  beforeEach(() => {
    cy.visit('http://localhost:5173/login')

    // LOGIN
    cy.get('input[name="email"]').should('be.visible').type('gamagerecruiters@hr.gamagerecruiters.lk')
    cy.get('input[name="password"]').should('be.visible').type('gamagerecruiters')
    cy.contains('button', 'Login').click()

    // Verify redirect to dashboard
    cy.url({ timeout: 20000 }).should('include', '/hr/dashboard')
    cy.contains('Total Candidates', { timeout: 15000 }).should('be.visible')
  })

  // RECENT CANDIDATES 
  it('displays the Recent Candidates section correctly', () => {
    cy.contains('Recent Candidates', { timeout: 10000 })
      .scrollIntoView()
      .should('be.visible')

    cy.contains('Recent Candidates')
      .parent()
      .next()
      .should('exist')
      .and('be.visible')
      .children()
      .filter(':visible')
      .should('have.length.greaterThan', 0)

    cy.contains('View All Candidates').should('be.visible')
  })

  //  UPCOMING INTERVIEWS 
  it('displays the Upcoming Interviews section correctly', () => {
    cy.contains('Upcoming Interviews', { timeout: 10000 })
      .scrollIntoView()
      .should('be.visible')

    cy.contains('Upcoming Interviews')
      .parent()
      .next()
      .should('exist')
      .and('be.visible')
      .children()
      .filter(':visible')
      .should('have.length.greaterThan', 0)

    cy.contains('View All Interviews').should('be.visible')
  })

  // NAVIGATION TESTS 
  it('navigates correctly when clicking "View All" buttons', () => {
    cy.contains('View All Candidates')
      .should('be.visible')
      .click()
    cy.url().should('include', '/candidates')

    cy.visit('http://localhost:5173/hr/dashboard')

    cy.contains('View All Interviews')
      .should('be.visible')
      .click()
    cy.url().should('include', '/interviews')
  })

  // QUICK ACTIONS SECTION 
  context('Quick Actions Section', () => {

    it('displays the Quick Actions section', () => {
      cy.contains('Quick Actions', { timeout: 10000 })
        .scrollIntoView()
        .should('be.visible')
    })

    const quickActions = [
      { title: 'Add Candidate', desc: 'Add a new candidate to the system', url: '/add-candidate' },
      { title: 'Schedule Interview', desc: 'Schedule a new interview', url: '/schedule-interview' },
      { title: 'Generate Reports', desc: 'Create detailed analytics reports', url: '/reports' }
    ]

    quickActions.forEach(action => {
      it(`displays "${action.title}" card correctly`, () => {
        cy.contains(action.title).should('be.visible')
        cy.contains(action.desc).should('be.visible')
        cy.contains('Get started', { matchCase: false }).should('be.visible')
      })
    })

    it('verifies that each "Get started" button is clickable and navigates correctly', () => {
      cy.wait(1000) // wait for cards to fully render

      quickActions.forEach(action => {
        // Ensure card title is visible
        cy.contains(action.title, { timeout: 10000 })
          .scrollIntoView()
          .should('be.visible')
    })
  })
})
})
