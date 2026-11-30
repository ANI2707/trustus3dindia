
// import { test, expect } from '@playwright/test';

// import { GetQuotePage } from '../pages/GetQuotePage';

import {test,expect} from "../fixtures/test-fixtures";

import { quoteData,services } from '../test-data/quote-data';


test.describe('Test Get Quote Form',()=>{

    test('Quote form should open successfully', async ({ quotePage }) => {

        await quotePage.openWebsite();

        await quotePage.openGetQuoteForm();

        await expect(quotePage.nameTextbox).toBeVisible();

        await expect(quotePage.emailTextbox).toBeVisible();

        await expect(quotePage.submitButton).toBeVisible();

    });

    
    
    test('User should successfully submit a quote request', async ({ quotePage }) => {

        // Create Page Object
        // const quotePage = new GetQuotePage(page);
    
        // Open website
        await quotePage.openWebsite();
    
        // Open quote form
        await quotePage.openGetQuoteForm();
    
        // Fill customer details
        await quotePage.fillName(quoteData.name);
    
        await quotePage.fillEmail(quoteData.email);
    
        await quotePage.fillPhone(quoteData.phone);
    
        // Select service
        await quotePage.selectService(quoteData.service);
    
        // Enter project description
        await quotePage.fillDescription(quoteData.description);
    
        // Select budget
        await quotePage.selectBudget(quoteData.budget);
    
        // Submit form
        await quotePage.submitQuote();
    
        // Verify successful submission
        await expect(quotePage.successHeading).toBeVisible();
    
    });

    for (const service of services) {

        test(`Verify service selection: ${service}`, async ({ quotePage }) => {
    
            await quotePage.openWebsite();
            await quotePage.openGetQuoteForm();
    
            await quotePage.selectService(service);
    
            // Verify selected value
            await expect(quotePage.serviceDropdown)
                .toHaveValue(service);
    
        });
    
    }
})



