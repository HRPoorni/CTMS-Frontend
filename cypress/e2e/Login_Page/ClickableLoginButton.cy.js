// Verify Login Button is Clickable

describe('Login Page Input Fields', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/')  //  login page URL
  });

  it('should allow clicking the Login button', () => {
    // Try placeholder or use name/id if needed
    cy.get('input[placeholder="Enter your email"]').type('gamagerecruiters@hr.gamagerecruiters.lk')
    cy.get('input[placeholder="Enter your password"]').type('gamagerecruiters')
    cy.contains('button', 'Login').click()
  });
});
