//Verify time Filturing tabs

describe('Verify Time Filter Tabs Functionality (Frontend UI Behavior)', () => {
  beforeEach(() => {
    //  Login
    cy.visit('http://localhost:5173/login')
    cy.get('input[name="email"]').type('gamagerecruiters@hr.gamagerecruiters.lk')
    cy.get('input[name="password"]').type('gamagerecruiters')
    cy.get('button').contains('Login').click()
    cy.url({ timeout: 15000 }).should('include', '/hr/dashboard')
  })

  it('should visually switch time filter tabs correctly', () => {
    cy.contains('Total Candidates', { timeout: 10000 }).should('be.visible')

    const tabs = ['Week', 'Month', 'Year']

    tabs.forEach((tab) => {
      cy.log(`Checking ${tab} tab`)

      // Click tab
      cy.contains(new RegExp(tab, 'i')).should('be.visible').click()

      // Wait briefly for UI update
      cy.wait(800)

      // Verify that clicked tab has active Tailwind style (green bg)
      cy.contains(new RegExp(tab, 'i'))
        .should('have.css', 'background-color')
        .and('match', /rgb\(0,\s?223,\s?130\)/) // matches #00df82

      // Verify that other tabs are not active
      tabs
        .filter((t) => t !== tab)
        .forEach((otherTab) => {
          cy.contains(new RegExp(otherTab, 'i'))
            .should('not.have.css', 'background-color', 'rgb(0, 223, 130)')
        })

      // Ensure dashboard main element remains visible
      cy.contains('Total Candidates').should('be.visible')
    })
  })
})
