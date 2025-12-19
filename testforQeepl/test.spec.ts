import { test, expect } from "@playwright/test";

test("Проверка, что кнопка перехода к оплате активна", async ({ page }) => {
  await page.goto('https://qeepl.com/ru/map');
  const logo=page.getByAltText('Qeepl logo')
  await expect(logo).toBeVisible();

  const cityInput=page.getByPlaceholder('Введите адрес или место');
  await expect(cityInput).toBeVisible();
  await cityInput.fill('Москва Россия');

  const moscowOption = page.locator('div.q-item__section.column.q-item__section--main', {
  has: page.locator('div.q-item__label', { hasText: 'Москва' })
  }).locator('div.q-item__label--caption', { hasText: 'Россия' }).first();
  await moscowOption.click();

  await page.getByRole('img', { name: 'Охотный Ряд' }).click();

  await page.getByRole('button', { name: 'Забронировать' }).click();

  const giveblock=page.getByText('Оставлю').locator('..').locator('..');
  await giveblock.locator('button').click();


  const today=new Date();
  const day1=new Date(today);
  day1.setDate(today.getDate()+2);
  const daynumber1=day1.getDate();
  await page.locator(`.q-date__calendar-item--in button`, {hasText: String(daynumber1),}).click();

  const day2=new Date(today);
  day2.setDate(today.getDate()+3);
  const daynumber2=day2.getDate();
  await page.locator(`.q-date__calendar-item--in button`, {hasText: String(daynumber2),}).click();
  
   await page.getByRole('button', { name: 'Закрыть' }).click();

   await page.getByRole('button', { name: 'Подтвердить' }).click();

   await expect(page.getByRole('button', { name: 'Забронировать через' })).toBeVisible();


 });



