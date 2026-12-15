import {Page, Locator, expect} from '@playwright/test'
import { BasePage } from './BasePage'
import { logger } from '../utils/Logger'

export class LoginPage extends BasePage{
    readonly username : Locator
    readonly password : Locator
    readonly signInButton : Locator
    readonly errorMessage : Locator

    constructor(page : Page){
        super(page)

        this.username = this.page.getByLabel('Username:')
        this.password = this.page.getByLabel('Password:')
        this.signInButton = this.page.getByRole('button', {name: 'Sign In'})
        this.errorMessage = this.page.locator('.alert-danger')
    }

    async open(): Promise<void>{
        logger.info('opening the page')
        await this.navigateTo('/loginpagePractise/')
        logger.info('Login page opened successfully')

        await this.page.screenshot(
            {path: 'screenshots/login_page.png',
                 fullPage: true
            })
    }

    async login(username:string, password:string) : Promise<void>{
        logger.info('Entering username')
        await this.username.fill(username)
        logger.info('Entering password')
        await this.password.fill(password)
        logger.info('Clicking sign in button')
        await this.signInButton.click()
        logger.info('Sign in button clicked successfully')
    }

    async verifyLoginError(expectedMessage: string) : Promise<void>{
        await expect(this.errorMessage).toContainText(expectedMessage)
    }

    async verifySuccessfulLogin() : Promise<void>{
        await expect(this.page).toHaveURL(/\/angularpractice\/shop/)
    }
}