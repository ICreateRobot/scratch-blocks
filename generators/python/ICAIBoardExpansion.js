'use strict';

goog.provide('Blockly.Python.ICAIBoardExpansion');
goog.require('Blockly.Python.AIBoard');

/** 注册 AI Board 外设积木与固件调用的对应关系。 */
(function() {
    const define = Blockly.Python.aiboardDefine_;
    const reporter = {reporter: true};
    const reportOn = object => ({reporter: true, object});
    const callOn = object => ({object});
    const string = (name, fallback, keyword) => [name, fallback, keyword, 'string'];
    const integer = (name, fallback, keyword) => [name, fallback, keyword, 'integer'];
    const literal = (name, fallback, keyword) => [name, fallback, keyword, 'literal'];
    const pin = string('PIN', "'P0'");

    // 以下对象式生成器用于旧项目。端口式传感器在下方注册各自的初始化和读取代码。
    const sensors = [
        ['SmokeSensor', 'smoke_sensor'],
        ['FlameSensor', 'flame_sensor'],
        ['GrayscaleSensor', 'grayscale_sensor'],
        ['Potentiometer', 'potentiometer']
    ];
    for (const [id, factory] of sensors) {
        define('create' + id, 'bot.expansion.' + factory, [pin], reporter);
        define('read' + id, 'SENSOR.read', [], reportOn('SENSOR'));
        define('read' + id + 'Raw', 'SENSOR.pin.read_analog', [], reportOn('SENSOR'));
        define('release' + id, 'SENSOR.pin.release', [], callOn('SENSOR'));
    }

    // Echo 下拉菜单可指定一个 P 引脚，或以 Python 的 None 交由固件自动配对。
    define('createUltrasonic', 'bot.expansion.ultrasonic', [
        pin, ['ECHO', 'None', 'echo', 'optionalString']
    ], reporter);
    define('readUltrasonicDistance', 'SENSOR.distance_cm', [], reportOn('SENSOR'));
    define('readUltrasonicEcho', 'SENSOR.read_us', [integer('TIMEOUT', '30000', 'timeout_us')], reportOn('SENSOR'));
    define('releaseUltrasonic', 'SENSOR.release', [], callOn('SENSOR'));

    define('createJoystick', 'bot.expansion.joystick', [], reporter);
    define('readJoystick', 'STICK.read', [], reportOn('STICK'));
    define('readJoystickDirection', 'STICK.direction', [integer('THRESHOLD', '50', 'threshold')], reportOn('STICK'));

    // LED 的低电平点亮和亮度反向处理由驱动负责。释放仍是单独的引脚操作。
    define('createLed', 'bot.expansion.led', [pin], reporter);
    define('turnLedOn', 'LED.on', [], callOn('LED'));
    define('turnLedOff', 'LED.off', [], callOn('LED'));
    define('setLedBrightness', 'LED.set_brightness', [integer('VALUE', '512')], callOn('LED'));
    define('releaseLed', 'LED.pin.release', [], callOn('LED'));

    define('createFan', 'bot.expansion.fan', [pin], reporter);
    define('setFanSpeed', 'FAN.set_speed', [integer('VALUE', '512')], callOn('FAN'));
    define('stopFan', 'FAN.stop', [], callOn('FAN'));
    define('releaseFan', 'FAN.pin.release', [], callOn('FAN'));

    define('createServo', 'bot.expansion.servo', [
        string('PORT', "'s1'"), integer('MIN', '600', 'min_us'), integer('MAX', '2400', 'max_us'),
        integer('ANGLE', '300', 'max_angle')
    ], reporter);
    define('writeServoAngle', 'SERVO.write_angle', [integer('ANGLE', '90')], callOn('SERVO'));
    define('detachServo', 'SERVO.detach', [], callOn('SERVO'));

    // run_for 接受小数秒。其余速度、角度和超时为整数，wait 用 Python 布尔值。
    // 留空的 run_for 超时使用 None，让固件按运行时长计算超时。
    const speed = integer('SPEED', '50');
    const finiteMoveOptions = [
        integer('SPEED', '50', 'speed'), literal('WAIT', 'False', 'wait'), integer('TIMEOUT', '10000', 'timeout_ms')
    ];
    define('createServoMotor', 'bot.expansion.servo_motor', [string('COLOR', "'red'")], reporter);
    define('runServoMotor', 'MOTOR.run', [speed], callOn('MOTOR'));
    define('runServoMotorTo', 'MOTOR.run_to', [integer('ANGLE', '90'), ...finiteMoveOptions], callOn('MOTOR'));
    define('rotateServoMotor', 'MOTOR.rotate', [integer('ANGLE', '90'), ...finiteMoveOptions], callOn('MOTOR'));
    define('runServoMotorFor', 'MOTOR.run_for', [
        speed, ['SECONDS', '1'], literal('WAIT', 'False', 'wait'), ['TIMEOUT', 'None', 'timeout_ms', 'optionalNumber']
    ], callOn('MOTOR'));
    define('waitForServoMotor', 'MOTOR.wait', [integer('TIMEOUT', '10000', 'timeout_ms')], callOn('MOTOR'));
    define('readServoMotor', 'MOTOR.read', [], reportOn('MOTOR'));
    define('stopServoMotor', 'MOTOR.stop', [], callOn('MOTOR'));

    // 模拟输入限制由驱动按实际引脚检测。此处区分 10 位映射值与 12 位原始值。
    define('createGpio', 'bot.expansion.pin', [pin], reporter);
    define('readGpioDigital', 'GPIO.read_digital', [['PULL', 'None', 'pull', 'optionalString']], reportOn('GPIO'));
    define('writeGpioDigital', 'GPIO.write_digital', [literal('VALUE', '1')], callOn('GPIO'));
    define('readGpioAnalog', 'GPIO.read_analog', [], reportOn('GPIO'));
    define('readGpioRawAnalog', 'GPIO.read_analog_raw', [], reportOn('GPIO'));
    define('writeGpioPwm', 'GPIO.write_analog', [integer('VALUE', '512')], callOn('GPIO'));
    define('releaseGpio', 'GPIO.release', [], callOn('GPIO'));

    // 直连舵机由 bot.EdgeServo 创建，而非 bot.expansion.servo 工厂。
    define('createEdgeServo', 'bot.EdgeServo', [
        string('PIN', "'P3'"), integer('MIN', '500', 'min_us'), integer('MAX', '2500', 'max_us')
    ], reporter);
    define('writeEdgeServoAngle', 'SERVO.write_angle', [integer('ANGLE', '90')], callOn('SERVO'));
    define('detachEdgeServo', 'SERVO.detach', [], callOn('SERVO'));

    const pythonName = name => Blockly.Python.variableDB_.getName(name, 'AIBoardExpansion');

    function deviceCache() {
        const devices = pythonName('_aiboard_devices');
        Blockly.Python.definitions_['aiboard:devices'] = devices + ' = {}';
        return devices;
    }

    function deviceGetter() {
        const devices = deviceCache();
        const name = pythonName('_aiboard_device');
        // 第一次执行该端口的积木时才初始化外设。循环、子程序和 IoT 回调复用同一实例，
        // 条件未命中时也不会提前占用引脚。保持输出直到用户执行熄灭、停止或关闭输出。
        Blockly.Python.definitions_['aiboard:device'] = [
            `def ${name}(key, factory, *args, **kwargs):`,
            `    if key not in ${devices}:`,
            `        ${devices}[key] = factory(*args, **kwargs)`,
            `    return ${devices}[key]`
        ].join('\n');
        return name;
    }

    function servoSettings() {
        const name = pythonName('_aiboard_servo_settings');
        Blockly.Python.definitions_['aiboard:servoSettings'] = name + ' = {}';
        return name;
    }

    const portKey = (factory, values) => '(' + [JSON.stringify(factory), ...values].join(', ') + ',)';

    function atPort(factory, selectors, {configureServo = false} = {}) {
        return (opcode, method, specs = [], options = {}) => {
            define(opcode + 'AtPort', args => {
                const generator = Blockly.Python;
                const selected = args.slice(0, selectors.length);
                const key = portKey(factory, selected);
                const bot = generator.aiboardModule_('bot');
                const constructor = bot + '.' + factory;
                const getter = deviceGetter();
                const init = [key, constructor, ...selected];
                if (configureServo) init.push(`**${servoSettings()}.get(${key}, {})`);
                const methodArgs = args.slice(selectors.length).join(', ');
                return `${getter}(${init.join(', ')}).${method}(${methodArgs})`;
            }, [...selectors, ...specs], options);
        };
    }

    function sensorInstance(factory, connection) {
        const generator = Blockly.Python;
        const bot = generator.aiboardModule_('bot');
        const constructor = `${bot}.expansion.${factory}`;
        if (connection.usesP7) {
            // P7 与板载 RGB 共用。旧积木使用该引脚时保留按需创建，让先执行的积木可以释放 P7。
            const key = portKey('expansion.' + factory, connection.args.map(arg => arg.replace(/^echo=/, '')));
            return `${deviceGetter()}(${[key, constructor, ...connection.args].join(', ')})`;
        }
        const name = pythonName(connection.name);
        // 固定接线的传感器在启动时按类型和端口初始化一次。工作区中即使有多个读值积木，
        // 或者循环和 IoT 回调同时读取该端口，也只生成一条创建语句。
        generator.setups_['aiboard:sensor:' + connection.name] =
            `${name} = ${constructor}(${connection.args.join(', ')})`;
        return name;
    }

    function sensorAtPort(factory, selectors, resolveConnection) {
        return (opcode, method, specs = []) => {
            define(opcode + 'AtPort', args => {
                const instance = sensorInstance(factory, resolveConnection(args.slice(0, selectors.length)));
                const methodArgs = args.slice(selectors.length).join(', ');
                return `${instance}.${method}(${methodArgs})`;
            }, [...selectors, ...specs], reporter);
        };
    }

    // 这几个端口是固定下拉选项。去掉 Python 字符串的引号，生成 smoke_p0 这样的名称。
    const portName = arg => arg.slice(1, -1).toLowerCase();
    for (const [id, factory] of sensors) {
        const sensor = sensorAtPort(factory, [pin], args => ({
            name: factory.replace(/_sensor$/, '') + '_' + portName(args[0]), args
        }));
        sensor('read' + id, 'read');
        sensor('read' + id + 'Raw', 'pin.read_analog');
    }

    const automaticEcho = {P0: 'P13', P1: 'P14', P2: 'P15'};
    function ultrasonicConnection([trig, echo = 'None']) {
        const paired = automaticEcho[trig.slice(1, -1)];
        // 自动配对和手动选择同一个 Echo 脚共用实例。只有手动指定不同的 Echo 才写出参数。
        const customEcho = echo !== 'None' && echo !== JSON.stringify(paired);
        const name = 'ultrasonic_' + portName(trig);
        return {
            name: customEcho ? name + '_' + portName(echo) : name,
            args: customEcho ? [trig, 'echo=' + echo] : [trig],
            usesP7: portName(trig) === 'p7' || portName(echo) === 'p7'
        };
    }
    // 新积木只保存 Trig，构造参数留给固件自动配对 P0/P1/P2 与 P13/P14/P15。
    sensorAtPort('ultrasonic', [pin], ultrasonicConnection)('readUltrasonicDistanceAuto', 'distance_cm');
    // 旧积木仍可读取项目文件中保存的手动 Echo 接线。
    const ultrasonic = sensorAtPort('ultrasonic', [pin, ['ECHO', 'None', null, 'optionalString']], ultrasonicConnection);
    ultrasonic('readUltrasonicDistance', 'distance_cm');
    ultrasonic('readUltrasonicEcho', 'read_us', [integer('TIMEOUT', '30000', 'timeout_us')]);

    const joystickConnection = {name: 'joystick', args: []};
    const joystick = sensorAtPort('joystick', [], () => joystickConnection);
    joystick('readJoystick', 'read');
    joystick('readJoystickDirection', 'direction', [integer('THRESHOLD', '50', 'threshold')]);
    Blockly.Python['AIBoard_readJoystickAxis'] = function(block) {
        const generator = Blockly.Python;
        if (!generator.aiboardInScript_(block)) return '';
        // 固件 read() 返回 (x, y)。同一个摇杆实例供两轴积木共用，每个积木只返回选中轴的数值。
        const index = block.getFieldValue('AXIS') === 'Y' ? 1 : 0;
        const instance = sensorInstance('joystick', joystickConnection);
        return [`${instance}.read()[${index}]`, generator.ORDER_MEMBER];
    };

    function ledAtPort(port) {
        const generator = Blockly.Python;
        const bot = generator.aiboardModule_('bot');
        const pinName = portName(port);
        const name = pythonName('led_' + pinName);
        // 同一端口只生成一条初始化语句，开关、调光和旧项目里的积木都引用这个对象。
        // P7 与板载 RGB 共用，选择 P7 时先按固件协议禁用 RGB，再创建外接 LED。
        const releaseRgb = pinName === 'p7' ? `${bot}.rgb.enable(enabled=False)\n` : '';
        generator.setups_['aiboard:led:' + pinName] =
            `${releaseRgb}${name} = ${bot}.expansion.led(${port})`;
        return name;
    }

    // 直接调用固件的 on/off，低电平点亮和 PWM 反向由驱动处理。
    define('setLedStateAtPort', ([port, state]) => `${ledAtPort(port)}.${state === 'False' ? 'off' : 'on'}()`, [
        pin, literal('STATE', 'True')
    ]);
    define('setLedBrightnessAtPort', ([port, brightness]) => `${ledAtPort(port)}.set_brightness(${brightness})`, [
        pin, integer('VALUE', '512')
    ]);
    define('turnLedOnAtPort', ([port]) => `${ledAtPort(port)}.on()`, [pin]);
    define('turnLedOffAtPort', ([port]) => `${ledAtPort(port)}.off()`, [pin]);

    const fan = atPort('expansion.fan', [pin]);
    fan('setFanSpeed', 'set_speed', [integer('VALUE', '512')]);
    fan('stopFan', 'stop');

    const motor = atPort('expansion.servo_motor', [string('COLOR', "'red'")]);
    motor('runServoMotor', 'run', [speed]);
    motor('runServoMotorTo', 'run_to', [integer('ANGLE', '90'), ...finiteMoveOptions]);
    motor('rotateServoMotor', 'rotate', [integer('ANGLE', '90'), ...finiteMoveOptions]);
    motor('runServoMotorFor', 'run_for', [
        speed, ['SECONDS', '1'], literal('WAIT', 'False', 'wait'), ['TIMEOUT', 'None', 'timeout_ms', 'optionalNumber']
    ]);
    motor('waitForServoMotor', 'wait', [integer('TIMEOUT', '10000', 'timeout_ms')]);
    motor('readServoMotor', 'read', [], reporter);
    motor('stopServoMotor', 'stop');

    const gpio = atPort('expansion.pin', [pin]);
    gpio('readGpioDigital', 'read_digital', [['PULL', 'None', 'pull', 'optionalString']], reporter);
    gpio('writeGpioDigital', 'write_digital', [literal('VALUE', '1')]);
    gpio('readGpioAnalog', 'read_analog', [], reporter);
    gpio('readGpioRawAnalog', 'read_analog_raw', [], reporter);
    gpio('writeGpioPwm', 'write_analog', [integer('VALUE', '512')]);

    function servoAtPort(factory, selector, suffix, calibration) {
        const servo = atPort(factory, [selector], {configureServo: true});
        servo('write' + suffix + 'Angle', 'write_angle', [integer('ANGLE', '90')]);

        const detachHelper = () => {
            const devices = deviceCache();
            const name = pythonName('_aiboard_detach_servo');
            // 仅关闭已初始化的舵机。创建直连舵机本身会先输出 90°，关闭时必须跳过这一步。
            Blockly.Python.definitions_['aiboard:detachServo'] = [
                `def ${name}(key):`,
                `    if key in ${devices}:`,
                `        ${devices}[key].detach()`,
                `        del ${devices}[key]`
            ].join('\n');
            return name;
        };

        define('detach' + suffix + 'AtPort', args =>
            `${detachHelper()}(${portKey(factory, args)})`, [selector]);

        define('configure' + suffix + 'AtPort', args => {
            const key = portKey(factory, args.slice(0, 1));
            const settings = servoSettings();
            const detach = detachHelper();
            const name = pythonName('_aiboard_configure_servo');
            // 校准积木只记录参数。变更已在用的端口时先关闭原输出，下次设置角度才重新初始化。
            Blockly.Python.definitions_['aiboard:configureServo'] = [
                `def ${name}(key, **settings):`,
                `    if ${settings}.get(key) != settings:`,
                `        ${detach}(key)`,
                `        ${settings}[key] = settings`
            ].join('\n');
            return `${name}(${[key, ...args.slice(1)].join(', ')})`;
        }, [selector, ...calibration]);
    }

    servoAtPort('expansion.servo', string('PORT', "'s1'"), 'Servo', [
        integer('MIN', '600', 'min_us'), integer('MAX', '2400', 'max_us'), integer('ANGLE', '300', 'max_angle')
    ]);
    servoAtPort('EdgeServo', string('PIN', "'P3'"), 'EdgeServo', [
        integer('MIN', '500', 'min_us'), integer('MAX', '2500', 'max_us')
    ]);
})();
