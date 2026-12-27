class LoginPage {
    get menuLogin() {
        return $('~Login');
    }

    get campoEmail() {
        return $('~input-email');
    }

    get campoSenha() {
        return $('~input-password');
    }

    get botaoLogin() {
        return $('~button-LOGIN');
    }

    async abrirLogin() {
        await this.menuLogin.click();
    }

    async logar(email, senha) {
        await this.campoEmail.setValue(email);
        await this.campoSenha.setValue(senha);
        await this.botaoLogin.click();
    }
}

module.exports = new LoginPage();
