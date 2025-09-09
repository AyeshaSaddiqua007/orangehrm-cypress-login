// LoginPage.js
class LoginPage {
    visit() {
      cy.visit('/');
      cy.get('input[name="username"]', { timeout: 10000 }).should('be.visible');
    }
  
    enterUsername(username) {
      cy.get('input[name="username"]').clear().type(username);
    }
  
    enterPassword(password) {
      cy.get('input[name="password"]').clear().type(password);
    }
  
    submit() {
      cy.get('button[type="submit"]').click();
    }
  
    getErrorMessage() {
      return cy.get('.oxd-alert-content-text', { timeout: 10000 });
    }
  
    clickForgotPassword() {
      cy.contains('Forgot your password?').click();
    }
  }
  
  export default new LoginPage(); // ES6 default export
  