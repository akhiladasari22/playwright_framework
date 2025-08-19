import { Page } from '@playwright/test';

export class logincredPage {
  constructor(page) {
    this.page = page;  // store page object
  }

  async goto() {
    await this.page.goto('https://demo.automationtesting.in/Register.html');
  }

  async fillForm(firstName, lastName, email, phone) {
    await this.page.fill('input[placeholder="First Name"]', firstName);
    await this.page.fill('input[placeholder="Last Name"]', lastName);
    await this.page.fill('input[type="email"]', email);
    await this.page.fill('input[type="tel"]', phone);
  }

  async submit() {
    //await this.page.click('button[type="submit"]');
    await this.page.click('button[type="button"]');


  }
}
