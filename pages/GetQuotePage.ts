import { Page, Locator } from "@playwright/test";

export class GetQuotePage {
  readonly page: Page;

  //locators
  readonly getQuoteButton: Locator;
  readonly nameTextbox: Locator;
  readonly emailTextbox: Locator;
  readonly phoneTextbox: Locator;
  readonly serviceDropdown: Locator;
  readonly descriptionTextbox: Locator;
  readonly budgetDropdown: Locator;
  readonly submitButton: Locator;
  readonly successHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    //initialize locators
    this.getQuoteButton = page.getByRole("button", {
      name: "Get a quote",
      exact: true,
    });
    this.nameTextbox = page.getByRole("textbox", {
      name: "Your name",
    });
    this.emailTextbox = page.getByRole("textbox", {
      name: "you@company.com",
    });
    this.phoneTextbox = page.getByRole("textbox", {
      name: "+91 XXXXX XXXXX",
    });
    this.serviceDropdown = page.getByRole("combobox").first();
    this.descriptionTextbox = page.getByRole("textbox", {
      name: "Describe your project,",
    });
    this.budgetDropdown = page.getByRole("combobox").nth(1);

    this.submitButton = page.getByRole("button", {
      name: "Submit quote request",
    });

    this.successHeading = page.getByRole("heading", {
      name: "Quote response received!",
    });
  }

  // Page actions

  async openWebsite() {
    await this.page.goto("/");
  }

  async openGetQuoteForm() {
    await this.getQuoteButton.click();
  }

  async fillName(name: string) {
    await this.nameTextbox.fill(name);
  }

  async fillEmail(email: string) {
    await this.emailTextbox.fill(email);
  }

  async fillPhone(phone: string) {
    await this.phoneTextbox.fill(phone);
  }

  async selectService(service: string) {
    await this.serviceDropdown.selectOption(service);
  }

  async fillDescription(description: string) {
    await this.descriptionTextbox.fill(description);
  }

  async selectBudget(budget: string) {
    await this.budgetDropdown.selectOption(budget);
  }

  async submitQuote() {
    await this.submitButton.click();
  }
}
