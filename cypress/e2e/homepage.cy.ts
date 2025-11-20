describe('Homepage', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should load successfully', () => {
    // Check that the page loaded (no error status)
    cy.url().should('include', '/');
  });

  it('should have a title', () => {
    cy.title().should('not.be.empty');
  });

  it('should have a main heading', () => {
    cy.get('h1').should('exist').and('be.visible');
  });

  it('should have navigation', () => {
    // Adjust selector to match your nav structure
    cy.get('nav').should('exist');
    cy.get('nav a').should('have.length.at.least', 1);
  });

  it('should have a footer', () => {
    cy.get('footer').should('exist');
  });

  it('should have no broken images', () => {
  cy.document().then((doc) => {
    const images = doc.querySelectorAll('img');
    
    if (images.length === 0) {
      cy.log('✓ No images on page');
      expect(images.length).to.equal(0);
    } else {
      cy.log(`Checking ${images.length} image(s)`);
      cy.get('img').each(($img) => {
        cy.wrap($img)
          .should('be.visible')
          .and(($img) => {
            expect($img[0].naturalWidth).to.be.greaterThan(0);
          });
      });
    }
  });
  });

  it('should have meta description', () => {
    cy.get('meta[name="description"]')
      .should('exist')
      .and('have.attr', 'content')
      .and('not.be.empty');
  });
})