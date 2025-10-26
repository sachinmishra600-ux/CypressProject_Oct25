    
  // test to check login functionality on simplilearn application
describe('Simplilearn login related test cases', () => {
    it('Open Simplilearn and login with valid credentials', () => {


        //1. Launch the application
        cy.visit('https://accounts.simplilearn.com/')
       
        //2. Enter the username
        let username = 'abc@xyz.com'
        cy.get('input[name="user_login"]').type(username)


        //3. Enter the password
        let password = 'Test@1234'
        cy.get('input[id="password"]').type(password)


        //4. Click on remember me checkbox
        cy.get('input[name="rememberMe"]').click()


        //5. Click on login button
        cy.get('input[name="btnlogin"]').click()


        //6. validate the error message
        let errMsg = 'The email address or password you have entered is invalid'
        cy.get('div[class="error_msg"]').contains(errMsg)
    })
})


