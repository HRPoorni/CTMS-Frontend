// verify page responsiveness

describe('Responsive Login Page Test', () => {
  const sizes = ['iphone-6', 'ipad-2', [1280, 720]]

  sizes.forEach(size => {
    it(`should display correctly on ${size}`, () => {
      if (Array.isArray(size)) {
        cy.viewport(size[0], size[1])
      } else {
        cy.viewport(size)
      }
      cy.visit('http://localhost:5173/')
      cy.contains('Login').should('be.visible')
    })
  })
});
