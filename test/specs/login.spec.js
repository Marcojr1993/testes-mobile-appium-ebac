const loginPage = require('../pageobjects/login.page');

describe('Login no app WDIO', () => {
    it('deve logar com email e senha validos', async () => {
        await loginPage.abrirLogin();
        await loginPage.logar('marco@teste.com', '12345678');

        const mensagem = await $('android=new UiSelector().textContains("You are logged in")');
        await mensagem.waitForDisplayed({ timeout: 10000 });
        await expect(mensagem).toBeDisplayed();

        await driver.acceptAlert();
    });
});
