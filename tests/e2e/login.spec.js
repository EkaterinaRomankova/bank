import { test, expect } from '@playwright/test';


test.describe('login page', () => {
  test.beforeEach( async ({ page }) => {
    await page.goto('/login');
  })

  test('Тест-кейс 0. Вход в личный кабинет.', async({ page }) => {
    await page.type('css = [placeholder="Логин клиента"]', 'test')
    await page.type('css = [placeholder="Пароль клиента"]', 'test')
    await page.locator('xpath = //button[text()="Вход"]').click()
  })

  test('Тест-кейс 1. Переход в пустую корзину.', async({ page }) => { 
    await page.type('css = [placeholder="Логин клиента"]', 'test')
    await page.type('css = [placeholder="Пароль клиента"]', 'test')
    await page.locator('xpath = //button[text()="Вход"]').click()
    const num_basket = await page.locator('.basket-count-items.badge').textContent()
    if (num_basket !== "0") {
      await page.locator('//a[@id="dropdownBasket"]').click()
      await page.locator('.btn.btn-danger').click()
    } 
    await page.locator('//a[@id="dropdownBasket"]').click()
    await expect(
    page.getByRole('button', { name: 'Перейти в корзину' })
        .or(page.getByRole('button', { name: 'Очистить корзину' }))
        .first()).toBeVisible();
    await expect(page.getByText('Итого к оплате: ')).toBeVisible();
    await page.locator('css = [href="/basket"]').click()
    await expect(page.locator('text = Server Error (#500)')).not.toBeVisible()
    })

    test('Тест-кейс 2. Переход в корзину с 1 неакционным товаром.', async({ page }) => { 
        await page.type('css = [placeholder="Логин клиента"]', 'test')
        await page.type('css = [placeholder="Пароль клиента"]', 'test')
        await page.locator('xpath = //button[text()="Вход"]').click()
        for (const row of await page.locator('.note-item.card.h-100').all()) {
        const classes = (await row.getAttribute('class'))?.split(' ') ?? [];
          console.log(classes)
          if (!classes.includes('hasDiscount')) {
            await page.locator('button.actionBuyProduct ').first().click()
  }
}
        // const products = await page.locator('.note-item.card.h-100').all()
        //   for(let i = 0; i <= products; i++){
        //     if (!i.includes('hasDiscount')){
        //       await page.locator('.actionBuyProduct').click()
        //     }
        //   }
       })
});