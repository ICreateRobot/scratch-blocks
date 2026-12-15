'use strict';

goog.provide('Blockly.Python.UIIot');
goog.require('Blockly.Python');
goog.require('Blockly.Python.AIBoard');
//远程显示二维码
Blockly.Python['UIIoT_showQRCode'] = function(block) {
    const x = Blockly.Python.valueToCode(block, 'X', Blockly.Python.ORDER_NONE);
    const y = Blockly.Python.valueToCode(block, 'Y', Blockly.Python.ORDER_NONE);
    const size = Blockly.Python.valueToCode(block, 'SIZE', Blockly.Python.ORDER_NONE);
    // const pythonCode = `QRCode(data="http://192.168.20.161:3000/preview/2D3PAZ4SU2PMNCMK",x=${x},y=${y},size=${size})\n`;
    const pythonCode = `QRCode(data="http://139.129.32.56:3000/preview/2D3PAZ4SU2PMNCMK",x=${x},y=${y},size=${size})\n`;

    if(isCurrentBlockHat(block)){
        return pythonCode
    }
    return '';
};
// 连接网络
Blockly.Python['UIIoT_connectNetwork'] = function(block) {
    if (!isCurrentBlockHat(block)) return '';

    const generator = Blockly.Python;
    const ssid = generator.valueToCode(block, 'SSID', generator.ORDER_NONE);
    const password = generator.valueToCode(block, 'PASSWORD', generator.ORDER_NONE);
    // 有效脚本中的连接网络积木才登记导入。同一程序共用一次导入，并使用实际模块别名避开同名变量。
    const bot = generator.aiboardModule_('bot');
    return `${bot}.connect_network(ssid=${ssid}, password=${password})\n`;
};

// 读数起始积木只有 DATA 插槽。交互起始积木用标准生成流程处理下接的语句链，
// 同时保留嵌套语句、禁用状态和扩展积木所需的导入。
function defineIoTCallback(block, componentType, parameters, returnsData) {
    const generator = Blockly.Python;
    const callbackName = componentType + '_' + block.getFieldValue('ITEM') + '_callback';
    const statements = returnsData ? '' : generator.blockToCode(block.getNextBlock());

    // 回调内给 Scratch 变量赋值时应更新模块级变量。板端传入的事件参数保留为局部变量。
    const variables = statements ? Object.values(generator.variables_)
        .map(definition => definition.split('=')[0].trim())
        .filter(name => !parameters.includes(name)) : [];
    const globals = variables.length ? 'global ' + variables.join(', ') + '\n' : '';
    let body = globals + statements;
    if (returnsData) {
        // DATA 可以连接变量或运算积木。没有可生成的表达式时返回 None。
        const data = generator.valueToCode(block, 'DATA', generator.ORDER_NONE) || 'None';
        body += 'return ' + data + '\n';
    } else if (!statements.split('\n').some(line => /^\s*[^#\s]/.test(line))) {
        // 只有注释或没有语句的函数体也需要一条有效的 Python 语句。
        body += 'pass\n';
    }

    generator.customFunctions_[callbackName] =
        'def ' + callbackName + '(' + parameters.join(', ') + '):\n' +
        generator.prefixLines(body, generator.INDENT);
    // 整条语句链已写入函数定义，请求生成器跳过默认的顶层输出。
    return null;
}

Blockly.Python['UIIoT_labelCallback'] = function(block) {
    return defineIoTCallback(block, 'label', [], true);
};

Blockly.Python['UIIoT_imageCallback'] = function(block) {
    return defineIoTCallback(block, 'image', [], true);
};

Blockly.Python['UIIoT_textCallback'] = function(block) {
    return defineIoTCallback(block, 'text', ['iot_text_value'], false);
};

Blockly.Python['UIIoT_buttonCallback'] = function(block) {
    return defineIoTCallback(block, 'button', [], false);
};

Blockly.Python['UIIoT_switchCallback'] = function(block) {
    return defineIoTCallback(block, 'switch', ['iot_switch_value'], false);
};

Blockly.Python['UIIoT_sliderCallback'] = function(block) {
    return defineIoTCallback(block, 'slider', ['iot_slider_value'], false);
};

Blockly.Python['UIIoT_gaugeCallback'] = function(block) {
    return defineIoTCallback(block, 'gauge', [], true);
};

Blockly.Python['UIIoT_joystickCallback'] = function(block) {
    return defineIoTCallback(block, 'joystick', ['iot_joystick_Xvalue', 'iot_joystick_Yvalue'], false);
};
