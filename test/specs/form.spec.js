const formPage = require('../pageobjects/form.page');

describe('Formulario no app WDIO', () => {
    it('deve preencher o campo de texto e validar o resultado', async () => {
        await formPage.abrirForms();
        await formPage.preencherTexto('Marco');

        await expect(formPage.resultadoTexto).toHaveText('Marco');
    });

    it('deve clicar no switch e validar a mudanca', async () => {
        await formPage.botaoSwitch.click();

        // Conferir o texto no Inspector se mudar na versao do app.
        await expect(formPage.textoSwitch).toBeDisplayed();
    });
});
