//Verify HR Creation Form Validations and UI Elements

describe('Admin Dashboard - Create HR Page (Frontend)', () => {
  const adminEmail = 'admin@ctms.com';
  const adminPassword = 'admin123';

  const selectors = {
    fullName: 'input[placeholder="Enter full name (e.g., John Doe)"]',
    email: 'input[placeholder="Enter email (e.g., john.doe@hr.gamagerecruiters.lk)"]',
    password: 'input[placeholder="Enter secure password (minimum 6 characters)"]',
    role: 'input[placeholder="Enter role (e.g., HR)"]',
  };

  //Define reusable login function
  const adminLogin = () => {
    cy.visit('http://localhost:5173/login');

    cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
      .should('be.visible')
      .type(adminEmail);

    cy.get('input[placeholder="Enter your password"]').type(adminPassword);
    cy.contains('button', 'Login').click();

    cy.url({ timeout: 10000 }).should('include', '/admin/dashboard');
  };

  // Create  admin session before each test
  beforeEach(() => {
    cy.session('adminSession', adminLogin);
    cy.visit('http://localhost:5173/admin/create-hr');
  });

  it('displays all required input fields', () => {
    cy.get('form', { timeout: 10000 }).should('exist');
    cy.get(selectors.fullName).should('be.visible');
    cy.get(selectors.email).should('be.visible');
    cy.get(selectors.password).should('be.visible');
    cy.get(selectors.role).should('be.visible');
    cy.contains('button', 'Create New HR').should('be.visible');
  });

  it('shows validation errors when fields are empty', () => {
    cy.contains('button', 'Create New HR').click();
    cy.contains('Full name is required').should('be.visible');
    cy.contains('Email is required').should('be.visible');
    cy.contains('Password is required').should('be.visible');
    cy.contains('Role is required').should('be.visible');
  });

  it('shows error for invalid email format', () => {
    cy.get(selectors.fullName).type('Invalid Email Test');
    cy.get(selectors.email).type('invalidemail');
    cy.get(selectors.password).type('123456');
    cy.get(selectors.role).type('HR');
    cy.contains('button', 'Create New HR').click();
    cy.get(selectors.email)
      .invoke('attr', 'class')
      .should('match', /border-red-(400|500)/); // accepts either red-400 or red-500

cy.get(selectors.email).should('have.class', 'bg-red-50'); // confirm background highlight

  });

  it('enforces password length requirement', () => {
    cy.get(selectors.fullName).type('Short Password User');
    cy.get(selectors.email).type('shortpass@hr.test.com');
    cy.get(selectors.password).type('123');
    cy.get(selectors.role).type('HR');
    cy.contains('button', 'Create New HR').click();
    cy.contains('Password must be at least 6 characters').should('be.visible');
  });

  
});
