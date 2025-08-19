import { test, expect } from '@playwright/test';
import { logincredPage } from '../pages/logincred.spec.js';
let URL = "https://demo.automationtesting.in/Register.html";
test('has title', async ({ page }) => {
  await page.goto(URL);
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Register");
    await expect(page).toHaveURL("https://demo.automationtesting.in/Register.html")
 const reg = await page.locator("//h2[normalize-space()='Register']")
await expect(reg).toBeVisible()
const refresh = page.locator("//button[text()='Refresh']")
await expect(refresh).toHaveAttribute('type', 'button')
const field = await page.locator("//input[@placeholder='First Name']")
await expect(field).toBeEnabled();
await field.fill('Akhila')
await expect(field).toHaveValue('Akhila');
await expect(field).toBeEditable();
const radio =  page.locator("//input[@value='FeMale']")
await radio.click();
await expect(radio).toBeChecked();

const checkbox =  ["//input[@value='Hockey']",
                   "//input[@value='Movies']",
                   "//input[@value='Cricket']"

];
for(const locate of checkbox){
  await page.locator(locate).check();
}
await page.waitForTimeout(5000);
for(const locate of checkbox){
  if(await page.locator(locate).isChecked()){
  await page.locator(locate).uncheck();
}}

//await checkbox.click()
//await expect(checkbox).toBeChecked();

  expect(page.locator('//input[@value="Hockey"]')).toBeTruthy();
await expect(page.locator(".active a")).toHaveText('Register') 

await expect(page.locator(".active a")).toContainText("Reg") 
await page.locator('#Skills').selectOption({label:'Client Support'})
// const skilltest = await page.locator('//select[@id="Skills"]//option')
//   //expect(skill.includes('Client Support')).toBeTruthy()
// let status = false;

// for(const step of skilltest){
//   //console.log(await skill.textContent());
//   let value = await step.textContent();
//   if(value.includes("Client Support")){
//     status = true;
//   break;

//   }
// }
// expect(status).toBeTruthy()

    await page.waitForTimeout(2000);
const count = page.locator('#country option')
await expect(count).toHaveCount(11)
await expect(count).not.toHaveCount(13)
//await expect(count.length).toBe(11);
console.log("Number of options:",count.length)

await page.locator("//a[normalize-space()='SwitchTo']").click()
 await page. waitForTimeout(5000);
 //page.on('dialog', async dialog =>{
   // expect(dialog.type()).toContain('alert')
    //expect(dialog.message()).toContain('I am an alert box!')
     //await dialog.accept();
    //});
 await page.locator("//a[normalize-space()='Alerts']").click()

 await page.locator('//button[@onclick="alertbox()"]').click()
 await page.locator('#OKTab').click()
 await page.locator("//a[normalize-space()='Alert with OK & Cancel']").click()
     await page. waitForTimeout(5000);

     page.on('dialog', async dialog =>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a Button !')
    await dialog.accept();
    });
await page.locator("//button[normalize-space()='click the button to display a confirm box']").click()

await page.locator("//a[normalize-space()='SwitchTo']").click()

await page.locator("//a[normalize-space()='Frames']").click()
const frame1 = page.frame({ url: 'https://demo.automationtesting.in/Frames.html' });   // iframe name is 'SingleFrame'

//sawait frame1.locator(('//input[@type="text"]')[1]).fill("Hello");
//await frame1.fill('//input[@type="text"]', 'Hello')
//  await page.frameLocator('#SingleFrame').locator('input[type="text"]').fill('Hello');
    await page.close();
  });
