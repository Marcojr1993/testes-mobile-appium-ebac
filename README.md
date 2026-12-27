# Exercicio EBAC - Modulo 17

Automacao de testes Android com Appium e WebdriverIO usando o app WDIO.

## Como rodar

1. Baixar o APK do app no repositorio webdriverio/native-demo-app, na parte de releases.
2. Renomear o arquivo para `app-wdio.apk` e colocar dentro da pasta `app/`.
3. Subir o emulador Pixel_8 e conferir com `adb devices`.
4. Instalar as dependencias e o driver do Appium:

```bash
npm install
npx appium driver install uiautomator2
```

5. Rodar os testes:

```bash
npm test
```

## Testes

- Login com email e senha validos, validando a mensagem de sucesso.
- Formulario preenchendo o campo de texto e validando o resultado.
- Clique no switch da tela de formulario.

Os seletores foram pegos por accessibility id. Se algum nao funcionar na versao do APK baixado, conferir no Appium Inspector.
