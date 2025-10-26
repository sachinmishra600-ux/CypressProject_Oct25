describe('Sample test to launch the application under test', () => {
  it('Open Simplilarn', () => {
    cy.visit('https://www.simplilearn.com/')
  })


  it('Open Google', () => {
    cy.visit('https://www.google.com/')
  })


  it('Open Swaglab', () => {
    cy.visit('https://www.saucedemo.com/')


    //verify the title of the page
    cy.title().should('eq', 'Swag Labs')

    //verify the title of the page
    cy.title().should('eq', 'Swag Labs')


    //verify the logo of the page
    cy.get('div[class="login_logo"]').should('be.visible')

    //Verify the username field is visible
    cy.get('input[id="user-name"]').should('be.visible')

    //Verify the password field is visible
    cy.get('input[name="password"]').should('be.visible')

    //verify the login button is visible
    cy.get('input[id="login-button"]').should('be.visible')


    // verify the login button value is Login
    cy.get('input[id="login-button"]').should('be.visible').should('have.value', 'Login')


  })
})



