import { test, expect } from '../fixtures/baseFixtures';

test.use({ storageState: 'auth.json' });

test('TC1: should display element correctly', async ({ billPaymentPage }) => {
    await billPaymentPage.goto();
    await billPaymentPage.verifyElementsDisplay();
});

test('TC2: Verify From Account list matches Overview accounts', async ({ page, accountOverviewPage, billPaymentPage }) => {
    await accountOverviewPage.goto();

    const overviewAccounts = await accountOverviewPage.getAccountNumbers();
    console.log("Overview accounts:", overviewAccounts);

    await billPaymentPage.goto();

    const fromAccountList = await billPaymentPage.getFromAccountList();
    console.log("From Account dropdown:", fromAccountList);

    const overviewSet = new Set(overviewAccounts);
    const fromSet = new Set(fromAccountList);

    expect(fromSet).toEqual(overviewSet);
});

test('TC3: should payment successfully', async ({ billPaymentPage }) => {
    await billPaymentPage.goto();
    await billPaymentPage.payment({
        payeeName: 'Nhi',
        address: 'abc street',
        city: 'Hanoi',
        state: 'xyz',
        zipCode: '12345',
        phone: '0123456789',
        account: '12345',
        verifyAccount: '12345',
        amount: '1',
        fromAccount: '14454'
    });
    await billPaymentPage.verifyPaymentSuccess();
}); 

test('TC4: should payment unsuccessfully when leave blank all required field', async ({ billPaymentPage }) => {
    await billPaymentPage.goto();
    await billPaymentPage.payment({
        payeeName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phone: '0123456789',
        account: '',
        verifyAccount: '',
        amount: '',
        fromAccount: '14454'
    });
    await billPaymentPage.errorMsgRequiredField();
}); 
