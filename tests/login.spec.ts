import { test, expect } from '../fixtures/baseFixtures';

test('TC1: should display element correctly', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.verifyElementsDisplay();
});

test('TC2: should login successfully', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login({
        userName: 'NhiTTT',
        password: 'Bb@123456'
    });
    await loginPage.verifyLoginSuccess();
});

test('TC3: should login unsuccessfully when leave blank all required field', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login({
        userName: '',
        password: ''
    });
    await loginPage.verifyLoginError();
}); 

test('TC4: should login unsuccessfully when input data acc not exists', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login({
        userName: '123',
        password: '123'
    });
    await loginPage.verifyLoginError();
});
