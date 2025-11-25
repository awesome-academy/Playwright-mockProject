import { test, expect } from '../fixtures/baseFixtures';

test('TC1: should display element correctly', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.verifyElementsDisplay();
});

test('TC2: should regist successfully', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.register({
        firstName: 'Nhi',
        lastName: 'Tran',
        address: 'abc street',
        city: 'Hanoi',
        state: 'xyz',
        zipCode: '12345',
        phone: '0123456789',
        ssn: '123-45-6789',
        username: 'NhiTTT',
        password: 'Bb@123456',
        paswordConfirm: 'Bb@123456'
    });
    await registerPage.verifyRegisterSuccess();
}); 

test('TC3: should regist unsuccessfully when leave blank all required field', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.register({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phone: '0123456789',
        ssn: '',
        username: '',
        password: '',
        paswordConfirm: ''
    });
    await registerPage.errorMsgRequiredField();
}); 

test('TC4: should regist unsuccessfully when input data field password confirm not match with field password', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.register({
        firstName: 'Nhi',
        lastName: 'Tran',
        address: 'abc street',
        city: 'Hanoi',
        state: 'xyz',
        zipCode: '12345',
        phone: '0123456789',
        ssn: '123-45-6789',
        username: 'NhiTTT',
        password: 'bB@123456',
        paswordConfirm: 'Cc@123456'
    });
    await registerPage.errorMsgNotMatchConfirmPassword();
});
