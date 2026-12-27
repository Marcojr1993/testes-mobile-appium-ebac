class FormPage {
    get menuForms() {
        return $('~Forms');
    }

    get campoTexto() {
        return $('~text-input');
    }

    get resultadoTexto() {
        return $('~input-text-result');
    }

    get botaoSwitch() {
        return $('~switch');
    }

    get textoSwitch() {
        return $('~switch-text');
    }

    get botaoActive() {
        return $('~button-Active');
    }

    async abrirForms() {
        await this.menuForms.click();
    }

    async preencherTexto(texto) {
        await this.campoTexto.setValue(texto);
    }
}

module.exports = new FormPage();
