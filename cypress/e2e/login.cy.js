import LoginPage from '../support/pages/LoginPage';
import DashboardPage from '../support/pages/DashboardPage';

describe('OrangeHRM Login Tests (POM)', () => {

  beforeEach(() => {
    LoginPage.visit();
  });

  it('Valid login -> should reach dashboard', () => {
    LoginPage.enterUsername('Admin');
    LoginPage.enterPassword('admin123');
    LoginPage.submit();

    DashboardPage.verifyOnDashboard();
  });
  it('Invalid password shows error', () => {
    LoginPage.enterUsername('Admin');
    LoginPage.enterPassword('wrongpass');
    LoginPage.submit();

    LoginPage.getErrorMessage().should('contain.text', 'Invalid credentials');
  });

  it('Empty fields show required validation', () => {
    LoginPage.submit();

    cy.get('span.oxd-input-field-error-message')
      .should('contain.text', 'Required');
  });

  it('Password field is masked', () => {
    cy.get('input[name="password"]').should('have.attr', 'type', 'password');
  });

  it('Logout works', () => {
    LoginPage.enterUsername('Admin');
    LoginPage.enterPassword('admin123');
    LoginPage.submit();

    DashboardPage.logout();
  });

  it('Username is NOT case-sensitive', () => {
    LoginPage.enterUsername('admin'); 
    LoginPage.enterPassword('admin123');
    LoginPage.submit();

    DashboardPage.verifyOnDashboard();
  });

  it('Whitespace in username should fail login', () => {
    LoginPage.enterUsername('  Admin  '); // with spaces
    LoginPage.enterPassword('admin123');
    LoginPage.submit();

    cy.url({ timeout: 10000 }).should('include', '/auth/login');
    LoginPage.getErrorMessage().should('contain.text', 'Invalid credentials');
  });

  it('Forgot Password link works', () => {
    LoginPage.clickForgotPassword();

    cy.url({ timeout: 10000 }).should('include', '/requestPasswordResetCode');
    cy.get('h6.oxd-text').should('contain.text', 'Reset Password');
  });

  it('Prevents SQL injection login', () => {
    LoginPage.enterUsername("Admin' OR 1=1 --");
    LoginPage.enterPassword('whatever');
    LoginPage.submit();

    LoginPage.getErrorMessage().should('contain.text', 'Invalid credentials');
  });

  it('Prevents XSS in username', () => {
    cy.on('window:alert', (text) => {
      throw new Error('XSS triggered alert: ' + text);
    });

    LoginPage.enterUsername('<script>alert(1)</script>');
    LoginPage.enterPassword('something');
    LoginPage.submit();

    LoginPage.getErrorMessage().should('contain.text', 'Invalid credentials');
  });

});

