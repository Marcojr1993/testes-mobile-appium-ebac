const path = require('path');

exports.config = {
    runner: 'local',
    specs: ['./test/specs/**/*.spec.js'],
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        // Ajustar se a versao do Android do emulador for outra.
        // 'appium:platformVersion': '15.0',
        'appium:deviceName': 'Pixel_8',
        'appium:udid': 'emulator-5554',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), 'app', 'app-wdio.apk'),
        'appium:newCommandTimeout': 240
    }],
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};
