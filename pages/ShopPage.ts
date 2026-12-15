import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ShopPage extends BasePage{
    readonly productCards : Locator
    readonly productName :Locator
    readonly addToCartButtons :Locator
    readonly checkOutButtons :Locator
    readonly cartCount : Locator
    readonly cartProducts : Locator

    constructor(page :Page){
        super(page)

        this.productCards = this.page.locator('.card')
        this.productName = this.page.locator('.card-title')
        this.addToCartButtons = this.page.getByRole('button', {name: 'Add'})
        this.checkOutButtons = this.page.getByRole('link', {name: /Checkout/})
        this.cartCount = this.page.locator('a.nav-link.btn-primary')
        this.cartProducts = this.page.getByRole('row')
    }

    async getProductCount(): Promise<number>{
        return await this.productCards.count()
    }

    async getProductName(): Promise<string[]>{
        return await this.productName.allTextContents()
    }

    async addProductToCart(productName:string): Promise<void>{
        const product = this.productCards.filter({
            hasText: productName
        })

        await product.getByRole('button', {name: 'Add'}).click()
    }

    async goToCheckOut(): Promise<void> {
    await this.cartCount.click();
}

    async verifyProductDetails() :  Promise<void>
{
    await expect(this.productCards.first()).toBeVisible()
}

    async verifyProductsexit(expectedProduct :string) : Promise<void>{
       
        await expect(this.productName).toContainText([expectedProduct])
    }

    async verifyCartCount(expectedCount: number): Promise<void> {
    await expect(this.cartCount).toContainText(
        new RegExp(`Checkout\\s*\\(\\s*${expectedCount}\\s*\\)`)
    );
}

    async verifyProductinCart(productName :string) : Promise<void>{
        const product = this.cartProducts.filter({
            hasText: productName
        })
        await expect(product).toHaveCount(1)
        await expect(product).toBeVisible()
    }
}