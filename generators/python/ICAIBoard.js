'use strict';

goog.provide('Blockly.Python.AIBoard');
goog.require('Blockly.Python');

// 只生成连在程序起始、子程序或 UI/IoT 回调下的积木。游离的积木不能在下载后执行。
Blockly.Python.aiboardInScript_ = function(block) {
    const root = block.getRootBlock();
    return !root.disabled && !root.previousConnection && !root.outputConnection;
};

Blockly.Python.aiboardModule_ = function(moduleName) {
    const generator = Blockly.Python;
    // GUI 预置的星号导入只引入成员。协议使用 bot.xxx 或 Screen.xxx，需要模块名本身。
    // 使用 Blockly 名称表，程序里有同名 Scratch 变量时会生成 import ... as ...。
    const alias = generator.variableDB_.getName(moduleName, 'AIBoard');
    generator.imports_['aiBoard:' + moduleName] =
        'import ' + moduleName + (alias === moduleName ? '' : ' as ' + alias);
    return alias;
};

// 对象插槽使用空文本影子作为占位符。只有连接变量、构造积木或其他表达式后，
// 才将该表达式用作实例，避免生成 ''.read() 或在读取时隐式创建第二个硬件对象。
function aiboardObjectCode(block, input, order) {
    const child = block.getInputTargetBlock(input);
    if (!child || (child.type === 'text' && child.isShadow())) return '';
    return Blockly.Python.valueToCode(block, input, order);
}

function aiboardInteger(code) {
    return /^-?(?:0|[1-9]\d*)$/.test(code) ? code : 'int(' + code + ')';
}

function aiboardArgument(block, spec) {
    const generator = Blockly.Python;
    const [input, fallback, keyword, mode] = spec;
    const child = block.getInputTargetBlock(input);
    const field = block.getFieldValue(input);
    const isTextLiteral = child && child.type === 'text';
    const text = isTextLiteral ? child.getFieldValue('TEXT') : field;
    let code;

    switch (mode) {
    case 'object':
        code = aiboardObjectCode(block, input, generator.ORDER_NONE);
        break;
    case 'optionalObject':
        code = aiboardObjectCode(block, input, generator.ORDER_NONE) || fallback;
        break;
    case 'string':
    case 'optionalString':
        // 文本和下拉项是字面量，路径中的反斜杠、换行以及引号需要转义。
        // 接入变量或其他报告积木时直接使用表达式，让固件收到运行时值。
        if (typeof text === 'string') {
            code = mode === 'optionalString' && !text ? fallback : JSON.stringify(text);
        } else {
            code = generator.valueToCode(block, input, generator.ORDER_NONE) || fallback;
        }
        break;
    case 'literal':
        // 下拉值是固件预期的 Python 常量，例如 None、False 和 0x51。
        code = /^(?:None|True|False|0x[\da-fA-F]+|0|[1-9]\d*)$/.test(field) ? field : fallback;
        break;
    case 'integer':
        code = aiboardInteger(generator.valueToCode(block, input, generator.ORDER_NONE) || fallback);
        break;
    case 'optionalNumber':
        if (isTextLiteral) {
            // 需要同时支持可编辑超时和 None，使用空文本影子。写入数字时先解析，
            // 其余输入仍按 Python 表达式使用，例如变量的值可以在运行时为 None。
            const number = Number(text);
            code = text.trim() && Number.isInteger(number) ? String(number) : fallback;
        } else {
            code = generator.valueToCode(block, input, generator.ORDER_NONE) || fallback;
        }
        break;
    case 'color':
    case 'lvColor':
        // Blockly 色板保存 #RRGGBB，Screen 大部分方法接收整数，二维码颜色接收 LVGL 对象。
        if (child && child.type === 'colour_picker') {
            const color = child.getFieldValue('COLOUR');
            code = /^#[\da-f]{6}$/i.test(color) ? '0x' + color.slice(1).toUpperCase() : fallback;
        } else {
            code = generator.valueToCode(block, input, generator.ORDER_NONE) || fallback;
        }
        if (mode === 'lvColor') code = generator.aiboardModule_('lvgl') + '.color_hex(' + code + ')';
        break;
    default:
        code = generator.valueToCode(block, input, generator.ORDER_NONE) || fallback;
    }

    return code && keyword ? keyword + '=' + code : code;
}

// 每条注册对应协议表中的一次调用。统一处理硬件模块导入、对象引用、关键字参数及积木形状。
Blockly.Python.aiboardDefine_ = function(opcode, method, specs, options = {}) {
    Blockly.Python['AIBoard_' + opcode] = function(block) {
        const generator = Blockly.Python;
        if (!generator.aiboardInScript_(block)) return '';

        const args = specs.map(spec => aiboardArgument(block, spec));
        if (args.some(arg => !arg)) return options.reporter ? ['None', generator.ORDER_ATOMIC] : '';

        let code;
        if (typeof method === 'function') {
            // 端口积木在运行到这一行时才取得实例，调用参数仍使用上面的协议转换规则。
            code = method(args);
        } else {
            const separator = method.indexOf('.');
            const receiver = options.object ?
                aiboardObjectCode(block, options.object, generator.ORDER_MEMBER) :
                generator.aiboardModule_(method.slice(0, separator));
            if (receiver) code = receiver + method.slice(separator) + '(' + args.join(', ') + ')';
        }
        if (!code) return options.reporter ? ['None', generator.ORDER_ATOMIC] : '';
        return options.reporter ? [code, generator.ORDER_FUNCTION_CALL] : code + '\n';
    };
};

Blockly.Python['AIBoard_importBot'] = function(block) {
    if (Blockly.Python.aiboardInScript_(block)) Blockly.Python.aiboardModule_('bot');
    return '';
};

const aiboardReporter = {reporter: true};

// 旧项目的按键、单轴和单轴原始值保留原字段，转换到新固件的按键和加速度计对象。
Blockly.Python['AIBoard_isButtonPressed'] = function(block) {
    const generator = Blockly.Python;
    if (!generator.aiboardInScript_(block)) return '';
    const button = block.getFieldValue('BUTTON') === 'B' ? 'b' : 'a';
    return [generator.aiboardModule_('bot') + '.button_' + button + '.is_pressed()', generator.ORDER_FUNCTION_CALL];
};
Blockly.Python['AIBoard_getAcceleration'] = function(block) {
    const generator = Blockly.Python;
    if (!generator.aiboardInScript_(block)) return '';
    const axis = {X: 'x', Y: 'y', Z: 'z'}[block.getFieldValue('AXIS')] || 'x';
    return [generator.aiboardModule_('bot') + '.sc7a20htr.get_' + axis + '()', generator.ORDER_FUNCTION_CALL];
};
Blockly.Python['AIBoard_getRawAcceleration'] = function(block) {
    const generator = Blockly.Python;
    if (!generator.aiboardInScript_(block)) return '';
    const index = Math.max(0, ['X', 'Y', 'Z'].indexOf(block.getFieldValue('AXIS')));
    return [generator.aiboardModule_('bot') + '.sc7a20htr.read_raw()[' + index + ']', generator.ORDER_MEMBER];
};

Blockly.Python.aiboardDefine_('getLightLevel', 'bot.light.read', [], aiboardReporter);
Blockly.Python.aiboardDefine_('getTemperatureHumidity', 'bot.aht30.read', [
    ['TIMEOUT', '500', 'timeout_ms', 'integer']
], aiboardReporter);
Blockly.Python.aiboardDefine_('getTemperature', 'bot.aht30.get_temperature', [], aiboardReporter);
Blockly.Python.aiboardDefine_('getHumidity', 'bot.aht30.get_humidity', [], aiboardReporter);
Blockly.Python.aiboardDefine_('getAccelerationAxes', 'bot.sc7a20htr.get_acceleration', [], aiboardReporter);
Blockly.Python.aiboardDefine_('getRawAccelerationAxes', 'bot.sc7a20htr.read_raw', [], aiboardReporter);
Blockly.Python.aiboardDefine_('setAccelerationRange', 'bot.sc7a20htr.set_range', [['RANGE', '2', null, 'literal']]);
Blockly.Python.aiboardDefine_('setRgbColor', 'bot.rgb.set_color', [
    ['R', '255', null, 'integer'],
    ['G', '0', null, 'integer'],
    ['B', '0', null, 'integer'],
    ['INDEX', 'None', 'index', 'literal']
]);
Blockly.Python.aiboardDefine_('setRgbBrightness', 'bot.rgb.set_brightness', [
    ['BRIGHTNESS', '32', null, 'integer']
]);
Blockly.Python.aiboardDefine_('clearRgb', 'bot.rgb.clear', []);
Blockly.Python.aiboardDefine_('enableRgb', 'bot.rgb.enable', [['ENABLED', 'True', 'enabled', 'literal']]);
Blockly.Python.aiboardDefine_('getSoundLevel', 'bot.audio.get_sound_level', [], aiboardReporter);
Blockly.Python.aiboardDefine_('setVolume', 'bot.audio.set_volume', [['VOL', '5', null, 'integer']]);
Blockly.Python.aiboardDefine_('playMusic', 'bot.audio.play_music', [['FILE', "''", null, 'string']]);
Blockly.Python.aiboardDefine_('playMusicUntilDone', 'bot.audio.play_music_until_done', [
    ['FILE', "''", null, 'string']
]);
Blockly.Python.aiboardDefine_('stopSounds', 'bot.audio.stop_sounds', []);
Blockly.Python.aiboardDefine_('setBacklight', 'bot.display.display.set_backlight', [
    ['VALUE', '100', null, 'integer']
]);
