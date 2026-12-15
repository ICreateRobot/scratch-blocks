/**
 * Visual Blocks Language
 *
 * Copyright 2021 openblock.cc.
 * https://github.com/openblockcc/openblock-blocks
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
'use strict';

goog.provide('Blockly.Python.control');

goog.require('Blockly.Python');


Blockly.Python['control_wait'] = function(block) {
    const generator = Blockly.Python;
    const duration = generator.valueToCode(block, 'DURATION', generator.ORDER_FUNCTION_CALL) || '0';
    const root = block.getRootBlock();
    if (root.type !== 'event_when' && root.type !== 'procedures_definition' && root.type !== 'event_whenflagclicked' &&
        !generator.isIoTCallbackHat_(root)) return '';

    let time = 'time';
    if (typeof generator.uiInitializationCode_ === 'string') {
        // 手动等待和循环末尾的自动延时共用一次导入及同一个模块别名。
        time = generator.aiboardModule_('time');
    } else {
        generator.definitions_['import time'] = 'import time';
    }
    if (block.getFieldValue('SECOND') === 's') return time + '.sleep(' + duration + ')\n';
    // 毫秒值可能来自回调参数或运算积木，表达式要在板端求值。
    const milliseconds = Number(duration);
    const seconds = Number.isFinite(milliseconds) ? milliseconds / 1000 : '(' + duration + ') / 1000';
    return time + '.sleep(' + seconds + ')\n';
};

Blockly.Python['control_repeat'] = function(block) {
    var repeats = Blockly.Python.valueToCode(block, 'TIMES',
        Blockly.Python.ORDER_FUNCTION_CALL);
    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');
    branch = Blockly.Python.addLoopTrap(branch, block.id);

    var code = "for count in range(" + repeats + "):\n";
    if (branch) {
        code += branch;
    } else {
        code += Blockly.Python.INDENT + "pass\n";
    }

    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code + Blockly.Python.aiBoardLoopDelay_();
    }else{
        return ''
    }
    
};

Blockly.Python['control_forever'] = function(block) {
    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');
    branch = Blockly.Python.addLoopTrap(branch, block.id);

    if (block.getRootBlock().type === 'event_whenmicrobitbegin') {
        Blockly.Python.firstLoop = false;
    }

    var code = `while True:\n`;
    code += branch;
    code += Blockly.Python.INDENT + "repeat()\n";

    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code + Blockly.Python.aiBoardLoopDelay_();
    }else{
        return ''
    }
};

Blockly.Python['control_if'] = function(block) {
    console.log('block------', block)
    var argument = Blockly.Python.valueToCode(block, 'CONDITION',
        Blockly.Python.ORDER_NONE) || 'False';
    console.log('control_if-------', argument)
    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');

    branch = Blockly.Python.addLoopTrap(branch, block.id);

    var code = "if " + argument + ":\n";
    if (branch) {
        code += branch;
    } else {
        code += Blockly.Python.INDENT + "pass\n";
    }
    console.log('code-----', code)

    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code;
    }else{
        return ''
    }
};

Blockly.Python['control_if_else'] = function(block) {
    var argument = Blockly.Python.valueToCode(block, 'CONDITION',
        Blockly.Python.ORDER_NONE) || 'False';
    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');
    branch = Blockly.Python.addLoopTrap(branch, block.id);
    var branch2 = Blockly.Python.statementToCode(block, 'SUBSTACK2');
    branch2 = Blockly.Python.addLoopTrap(branch2, block.id);

    var code = "if " + argument + ":\n";
    if (branch) {
        code += branch;
    } else {
        code += Blockly.Python.INDENT + "pass\n";
    }
    code += "else:\n";
    if (branch2) {
        code += branch2;
    } else {
        code += Blockly.Python.INDENT + "pass\n";
    }

    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code;
    }else{
        return ''
    }
    
};

Blockly.Python['control_wait_until'] = function(block) {
    var argument = Blockly.Python.valueToCode(block, 'CONDITION',
        Blockly.Python.ORDER_NONE) || 'False';
    var code = "while not (" + argument + "):\n";
    code += Blockly.Python.INDENT + "repeat()\n";
    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code + Blockly.Python.aiBoardLoopDelay_();
    }else{
        return ''
    }
};

Blockly.Python['control_repeat_until'] = function(block) {
    var argument = Blockly.Python.valueToCode(block, 'CONDITION',
        Blockly.Python.ORDER_NONE) || 'False';

    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');
    branch = Blockly.Python.addLoopTrap(branch, block.id);

    var code = "while not (" + argument + "):\n";
    code += branch;
    code += Blockly.Python.INDENT + "repeat()\n";
    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code + Blockly.Python.aiBoardLoopDelay_();
    }else{
        return ''
    }
};


Blockly.Python['control_while'] = function(block) {

    var argument = Blockly.Python.valueToCode(block, 'CONDITION',
        Blockly.Python.ORDER_NONE) || 'False';
    var branch = Blockly.Python.statementToCode(block, 'SUBSTACK');
    branch = Blockly.Python.addLoopTrap(branch, block.id);

    if (block.getRootBlock().type === 'event_whenmicrobitbegin') {
        Blockly.Python.firstLoop = false;
    }

    var code = `while ${argument}:\n`;
    code += branch;
    code += Blockly.Python.INDENT + "repeat()\n";

    let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition' || parent.type === 'event_whenflagclicked' ||
        Blockly.Python.isIoTCallbackHat_(parent)){
        return code + Blockly.Python.aiBoardLoopDelay_();
    }else{
        return ''
    }
};
