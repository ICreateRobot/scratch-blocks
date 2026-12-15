'use strict';

goog.provide('Blockly.Python.ICAIBoardScreen');
goog.require('Blockly.Python.AIBoard');

// 屏幕构造器返回 Python 对象。对象可存入变量，也可直接插入其他积木的对象输入。
// 所有 setter 调用该对象的方法，重复使用同一变量不会在设备上另建控件。
const aiBoardScreenReporter = {reporter: true};
const aiBoardScreenObject = {object: 'OBJECT'};
const aiBoardScreenObjectReporter = {object: 'OBJECT', reporter: true};
const aiBoardScreenDefine = Blockly.Python.aiboardDefine_;

const aiBoardScreenParent = ['PARENT', 'None', 'parent', 'optionalObject'];
const aiBoardScreenIndex = ['INDEX', '-1', 'index', 'integer'];
const aiBoardScreenBackground = ['BKG_COLOR', '0x000000', 'bkg_color', 'color'];
const aiBoardScreenBorderWidth = ['BORDER_WIDTH', '1', 'border_width', 'integer'];
const aiBoardScreenBorderColor = ['BORDER_COLOR', '0xFFFFFF', 'border_color', 'color'];

function aiBoardScreenPosition(x, y) {
    return [['X', x, 'x', 'integer'], ['Y', y, 'y', 'integer']];
}

function aiBoardScreenSize(w, h) {
    return [['W', w, 'w', 'integer'], ['H', h, 'h', 'integer']];
}

function aiBoardScreenTextStyle(text) {
    return [
        aiBoardScreenBackground,
        ['TEXT_COLOR', '0xFFFFFF', 'text_color', 'color'],
        ['TEXT', text, 'text', 'string'],
        ['TEXT_SIZE', '18', 'text_size', 'literal']
    ];
}

function aiBoardScreenSetter(type, property, method, args) {
    // 坐标、大小和控件数值都由固件按整数读取。小数缩放、颜色和文本显式声明自己的类型。
    const typedArgs = args.map(([input, fallback, key, mode = 'integer']) => [input, fallback, key, mode]);
    aiBoardScreenDefine('screen' + type + 'Set' + property, 'OBJECT.' + method, typedArgs, aiBoardScreenObject);
}

function aiBoardScreenGetter(type, property, method) {
    aiBoardScreenDefine('screen' + type + 'Get' + property, 'OBJECT.' + method, [], aiBoardScreenObjectReporter);
}

function aiBoardScreenConstructor(type, args) {
    aiBoardScreenDefine('screenCreate' + type, 'Screen.' + type, args, aiBoardScreenReporter);
}

function aiBoardScreenPositionSetters(type, x, y) {
    aiBoardScreenSetter(type, 'Pos', 'set_pos', [['X', x], ['Y', y]]);
    aiBoardScreenSetter(type, 'X', 'set_x', [['X', x]]);
    aiBoardScreenSetter(type, 'Y', 'set_y', [['Y', y]]);
}

function aiBoardScreenSizeSetters(type, w, h) {
    aiBoardScreenSetter(type, 'Size', 'set_size', [['W', w], ['H', h]]);
    aiBoardScreenSetter(type, 'Width', 'set_width', [['W', w]]);
    aiBoardScreenSetter(type, 'Height', 'set_height', [['H', h]]);
}

function aiBoardScreenIndexSetter(type) {
    aiBoardScreenSetter(type, 'Index', 'set_index', [['INDEX', '-1']]);
}

function aiBoardScreenTextSetters(type, text) {
    aiBoardScreenSetter(type, 'Text', 'set_text', [['TEXT', text, null, 'string']]);
    aiBoardScreenSetter(type, 'TextColor', 'set_text_color', [['COLOR', '0xFFFFFF', null, 'color']]);
    aiBoardScreenSetter(type, 'TextSize', 'set_text_size', [['TEXT_SIZE', '18', null, 'literal']]);
}

function aiBoardScreenBackgroundSetter(type) {
    aiBoardScreenSetter(type, 'BackgroundColor', 'set_background_color', [['COLOR', '0x000000', null, 'color']]);
}

function aiBoardScreenBorderSetters(type) {
    aiBoardScreenSetter(type, 'BorderColor', 'set_border_color', [['COLOR', '0xFFFFFF', null, 'color']]);
    aiBoardScreenSetter(type, 'BorderWidth', 'set_border_width', [['WIDTH', '1']]);
}

// 导入积木和构造器共用模块导入。空父对象转成 None，由固件决定当前屏幕。
Blockly.Python['AIBoard_screenImport'] = function(block) {
    if (Blockly.Python.aiboardInScript_(block)) Blockly.Python.aiboardModule_('Screen');
    return '';
};
aiBoardScreenDefine('screenClear', 'Screen.clear_screen', [aiBoardScreenParent]);
aiBoardScreenDefine('screenCreateManager', 'Screen.ScreenManager', [], aiBoardScreenReporter);
aiBoardScreenDefine('screenCreatePage', 'OBJECT.create_screen', [], aiBoardScreenObjectReporter);
aiBoardScreenDefine('screenSwitchPage', 'OBJECT.switch', [['PAGE', null, null, 'object']], aiBoardScreenObject);

// 构造器使用协议中的参数名，简单 setter 则按文档的顺序传位置参数。
aiBoardScreenConstructor('Background', [['COLOR', '0x000000', null, 'color'], aiBoardScreenParent]);
aiBoardScreenSetter('Background', 'Color', 'set_color', [['COLOR', '0x000000', null, 'color']]);

aiBoardScreenConstructor('Title', [aiBoardScreenIndex, ...aiBoardScreenTextStyle("'title'"), aiBoardScreenParent]);
aiBoardScreenTextSetters('Title', "'title'");
aiBoardScreenIndexSetter('Title');
aiBoardScreenBackgroundSetter('Title');

aiBoardScreenConstructor('Label', [
    ...aiBoardScreenPosition('20', '50'), ...aiBoardScreenSize('80', '40'),
    aiBoardScreenIndex, ...aiBoardScreenTextStyle("'Label'"), aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Label', '20', '50');
aiBoardScreenSetter('Label', 'Size', 'set_size', [['W', '80'], ['H', '40']]);
aiBoardScreenIndexSetter('Label');
aiBoardScreenTextSetters('Label', "'Label'");
aiBoardScreenBackgroundSetter('Label');

aiBoardScreenConstructor('Rectangle', [
    ...aiBoardScreenPosition('20', '50'), ...aiBoardScreenSize('80', '40'),
    aiBoardScreenIndex, aiBoardScreenBackground, aiBoardScreenBorderWidth, aiBoardScreenBorderColor, aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Rectangle', '20', '50');
aiBoardScreenSizeSetters('Rectangle', '80', '40');
aiBoardScreenIndexSetter('Rectangle');
aiBoardScreenBackgroundSetter('Rectangle');
aiBoardScreenBorderSetters('Rectangle');

aiBoardScreenConstructor('Circle', [
    ...aiBoardScreenPosition('20', '50'), ['R', '30', 'r', 'integer'], aiBoardScreenIndex, aiBoardScreenBackground,
    aiBoardScreenBorderWidth, aiBoardScreenBorderColor, aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Circle', '20', '50');
aiBoardScreenSetter('Circle', 'Radius', 'set_radius', [['R', '30']]);
aiBoardScreenIndexSetter('Circle');
aiBoardScreenBackgroundSetter('Circle');
aiBoardScreenBorderSetters('Circle');

aiBoardScreenConstructor('Line', [
    ['X1', '20', 'x1', 'integer'], ['Y1', '100', 'y1', 'integer'], ['X2', '120', 'x2', 'integer'],
    ['Y2', '100', 'y2', 'integer'], ['WIDTH', '2', 'width', 'integer'],
    ['COLOR', '0xFFFFFF', 'color', 'color'], aiBoardScreenIndex,
    ['RADIAN', 'True', 'radian', 'literal'], aiBoardScreenParent
]);
aiBoardScreenSetter('Line', 'Pos', 'set_pos', [['X1', '20'], ['Y1', '100'], ['X2', '120'], ['Y2', '100']]);
aiBoardScreenSetter('Line', 'Color', 'set_color', [['COLOR', '0xFFFFFF', null, 'color']]);
aiBoardScreenSetter('Line', 'Width', 'set_width', [['WIDTH', '2']]);
aiBoardScreenIndexSetter('Line');
aiBoardScreenSetter('Line', 'Radian', 'set_radian', [['RADIAN', 'True', null, 'literal']]);

// 缩放倍数可以是小数。路径留空时构造一个无图片的控件，之后可用 set_src 设置。
aiBoardScreenConstructor('Image', [
    ['IMG_SRC', 'None', 'img_src', 'optionalString'], ...aiBoardScreenPosition('0', '30'),
    aiBoardScreenIndex, ['SX', '1', 'sx', 'number'], ['SY', '1', 'sy', 'number'], aiBoardScreenParent
]);
aiBoardScreenSetter('Image', 'Scale', 'set_scale_xy', [['SX', '1', null, 'number'], ['SY', '1', null, 'number']]);
aiBoardScreenSetter('Image', 'Src', 'set_src', [['IMG_SRC', "''", null, 'string']]);
aiBoardScreenPositionSetters('Image', '0', '30');
aiBoardScreenIndexSetter('Image');

aiBoardScreenConstructor('Button', [
    ...aiBoardScreenPosition('50', '50'), ...aiBoardScreenSize('100', '50'),
    aiBoardScreenIndex, ...aiBoardScreenTextStyle("'Button'"), aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Button', '50', '50');
aiBoardScreenSizeSetters('Button', '100', '50');
aiBoardScreenIndexSetter('Button');
aiBoardScreenBackgroundSetter('Button');
aiBoardScreenTextSetters('Button', "'Button'");

aiBoardScreenConstructor('Slider', [
    ...aiBoardScreenPosition('50', '50'), ...aiBoardScreenSize('100', '10'), aiBoardScreenIndex,
    ['MIN_VALUE', '0', 'min_value', 'integer'], ['MAX_VALUE', '100', 'max_value', 'integer'],
    ['VALUE', '50', 'value', 'integer'],
    ['BG_C', '0x2193F3', 'bg_c', 'color'], ['COLOR', '0x2193F3', 'color', 'color'], aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Slider', '50', '50');
aiBoardScreenSizeSetters('Slider', '100', '10');
aiBoardScreenSetter('Slider', 'Range', 'set_range', [['MIN_VALUE', '0'], ['MAX_VALUE', '100']]);
aiBoardScreenSetter('Slider', 'Value', 'set_value', [['VALUE', '50'], ['ANIM', 'True', 'anim', 'literal']]);
aiBoardScreenSetter('Slider', 'BgColor', 'set_bg_color', [['COLOR', '0x2193F3', null, 'color']]);
aiBoardScreenSetter('Slider', 'IndicatorColor', 'set_indicator_color', [['COLOR', '0x2193F3', null, 'color']]);
aiBoardScreenIndexSetter('Slider');
aiBoardScreenGetter('Slider', 'Value', 'get_value');

aiBoardScreenConstructor('Switch', [
    ...aiBoardScreenPosition('50', '50'), ...aiBoardScreenSize('100', '50'), aiBoardScreenIndex,
    ['BG_C', '0xE7E3E7', 'bg_c', 'color'], ['BG_C_CHECKED', '0x0288FB', 'bg_c_checked', 'color'],
    ['CIRCLE_C', '0xFFFFFF', 'circle_c', 'color'], ['STATE', 'False', 'state', 'literal'], aiBoardScreenParent
]);
aiBoardScreenPositionSetters('Switch', '50', '50');
aiBoardScreenSizeSetters('Switch', '100', '50');
aiBoardScreenIndexSetter('Switch');
aiBoardScreenSetter('Switch', 'BgColor', 'set_bg_color', [['COLOR', '0xE7E3E7', null, 'color']]);
aiBoardScreenSetter('Switch', 'BgColorChecked', 'set_bg_color_checked', [['COLOR', '0x0288FB', null, 'color']]);
aiBoardScreenSetter('Switch', 'CircleColor', 'set_circle_color', [['COLOR', '0xFFFFFF', null, 'color']]);
// 固件暂未使用开关的 anim 参数，仍保留文档中的参数，后续固件支持时无需重新放置积木。
aiBoardScreenSetter('Switch', 'State', 'set_state', [['STATE', 'False', null, 'literal'], ['ANIM', 'True', 'anim', 'literal']]);
aiBoardScreenGetter('Switch', 'State', 'get_state');

aiBoardScreenConstructor('QRCode', [
    ['DATA', 'None', 'data', 'optionalString'], ...aiBoardScreenPosition('0', '0'), ['SIZE', '120', 'size', 'integer'],
    aiBoardScreenParent
]);
aiBoardScreenSetter('QRCode', 'Data', 'set_data', [['DATA', "''", null, 'string']]);
aiBoardScreenPositionSetters('QRCode', '0', '0');
aiBoardScreenSetter('QRCode', 'Size', 'set_size', [['SIZE', '120']]);
// 二维码的深浅色和其他控件不同，固件方法需要 LVGL 颜色对象。
aiBoardScreenSetter('QRCode', 'DarkColor', 'set_dark_color', [['COLOR', '0x000000', null, 'lvColor']]);
aiBoardScreenSetter('QRCode', 'LightColor', 'set_light_color', [['COLOR', '0xFFFFFF', null, 'lvColor']]);
aiBoardScreenDefine('screenQRCodeCenter', 'OBJECT.center', [], aiBoardScreenObject);
