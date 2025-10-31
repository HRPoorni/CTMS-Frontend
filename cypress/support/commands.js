Cypress.Commands.add('loginUi', (email, password) => {
  cy.visit('http://localhost:5173/') // or your login page URL
  cy.get('input[placeholder="Enter your email"]').type(email)
  cy.get('input[placeholder="Enter your password"]').type(password)
  cy.get('button').contains('Login').click()
})

// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })