const formPage = require('../pageobjects/form.page');

describe('Formulario no app WDIO', () => {
    beforeEach(async () => {
        await formPage.abrirForms();
    });

    it('deve preencher o campo de texto e validar o resultado', async () => {
        await formPage.preencherTexto('Marco');

        await expect(formPage.resultadoTexto).toHaveText('Marco');
    });

    it('deve clicar no switch e validar a mudanca', async () => {
        // O switch comeca ligado (ON). Depois do clique tem que estar OFF,
        // senao o teste passaria mesmo sem o switch mudar.
        await expect(formPage.textoSwitch).toHaveText(
            expect.stringContaining('ON')
        );

        await formPage.botaoSwitch.click();

        await expect(formPage.textoSwitch).toHaveText(
            expect.stringContaining('OFF')
        );
    });
});
