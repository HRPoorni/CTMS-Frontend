//Verify Dashboard page loading

describe('CTMS Dashboard Page Load Test', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login', { timeout: 20000 })

    cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type('gamagerecruiters@hr.gamagerecruiters.lk')

    cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type('gamagerecruiters')

    cy.contains('button', 'Login', { timeout: 10000 })
      .should('be.visible')
      .should('not.be.disabled')
      .click()

    cy.wait(1000)
    cy.url().then(u => cy.log('URL after click: ' + u))

    cy.url({ timeout: 20000 }).should(url => {
      expect(url).to.satisfy(u => u.includes('/hr/dashboard') || u.includes('/dashboard') || u.includes('/home'))
    })

    cy.contains(/Candidate Tracking|CTMS|Dashboard/i, { timeout: 15000 }).should('be.visible')
  })

  it('should load HR Dashboard successfully', () => {
    cy.contains('Total Candidates', { timeout: 10000 }).should('be.visible')
    cy.contains('New Candidates', { timeout: 10000 }).should('be.visible')
    cy.contains('Hired', { timeout: 10000 }).should('be.visible')
    
  })
})

