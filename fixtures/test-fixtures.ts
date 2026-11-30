import {test as base,expect} from "@playwright/test";
import { GetQuotePage } from "../pages/GetQuotePage";

type MyFixtures={
    quotePage : GetQuotePage
}

export const test = base.extend<MyFixtures>({
    quotePage:async({page},use)=>{
        const quotePage=new GetQuotePage(page);
        await use(quotePage);
    }
})

export {expect};