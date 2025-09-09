class DashboardPage {
  verifyOnDashboard() {
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.get('.oxd-topbar-header-title', { timeout: 10000 })
      .should('contain.text', 'Dashboard');
  }

  logout() {
    cy.get('.oxd-userdropdown-tab', { timeout: 10000 }).click();
    cy.contains('Logout').click();
    cy.url({ timeout: 10000 }).should('include', '/auth/login');
  }
}

export default new DashboardPage();


