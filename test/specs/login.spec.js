const loginPage = require('../pageobjects/login.page');

describe('Login no app WDIO', () => {
    beforeEach(async () => {
        await loginPage.abrirLogin();
    });

    it('deve logar com email e senha validos', async () => {
        await loginPage.logar('marco@teste.com', '12345678');

        const mensagem = await $('android=new UiSelector().textContains("You are logged in")');
        await mensagem.waitForDisplayed({ timeout: 10000 });
        await expect(mensagem).toBeDisplayed();

        await driver.acceptAlert();
    });

    it('deve exibir erro ao logar com email invalido', async () => {
        await loginPage.logar('email-invalido', '12345678');

        const erro = await $('android=new UiSelector().textContains("Please enter a valid email address")');
        await erro.waitForDisplayed({ timeout: 10000 });
        await expect(erro).toBeDisplayed();
    });
});
