'use strict';


goog.provide('Blockly.Python.ic2007');

goog.require('Blockly.Python');
Blockly.Python['ic2007_motor']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('PORT') || 'False';
    let DEGREE= Blockly.Python.valueToCode(block, 'DEGREE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'DEGREE');

    let code =`icrobot.servo.write_angle(${PORT},int(${DEGREE}))\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_servo']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('TWO') || 'False';
    let MODE= block.getFieldValue('ONE') || 'False';
    let code = ''
    if(MODE=='GENERAL'){
        code =`icrobot.servomotor.set_addr(${PORT},0x50)\n`
        
    }else if(MODE=='LIGHT_RED'){
        code =`icrobot.servomotor.set_addr(${PORT},0x51)\n`
    }else if(MODE=='LIGHT_GREEN'){
        code =`icrobot.servomotor.set_addr(${PORT},0x52)\n`
    }else if(MODE=='LIGHT_BLUE'){
        code =`icrobot.servomotor.set_addr(${PORT},0x53)\n`
    }else if(MODE=='LIGHT_YELLOW'){
        code =`icrobot.servomotor.set_addr(${PORT},0x54)\n`
    }
    
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};
Blockly.Python['ic2007_servoSpeed']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('TWO') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');

    let code =`icrobot.servomotor.run(${PORT},${SPEED})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_servoSpeedTime']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('THREE') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let SEC= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');

    let code =`icrobot.servomotor.run_for_time(${PORT},${SPEED},${SEC})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_servoSpeedAbsolute']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('THREE') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let DEGREE= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');

    let code =`icrobot.servomotor.run_to_absolute_position(${PORT},${SPEED},${DEGREE})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_servoSpeedRelative']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('THREE') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let DEGREE= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');

    let code =`icrobot.servomotor.run_to_relative_position(${PORT},${SPEED},${DEGREE})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_servoStop']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORT= block.getFieldValue('TWO') || 'False';


    let code =`icrobot.servomotor.run(${PORT},0)\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_movePort']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let PORTL= block.getFieldValue('ONE') || 'False';
    let PORTR= block.getFieldValue('TWO') || 'False';


    let code =`icrobot.motor.set_wheel_port(${PORTL},${PORTR})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_move']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let DIR= block.getFieldValue('ONE') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');


    let code =``
    if(DIR=='1'){
        code = `icrobot.motor.move_forward(${SPEED},-1,-1)\n`
    }else if(DIR=='2'){
        code = `icrobot.motor.move_backward(${SPEED},-1,-1)\n`
    }else if(DIR=='3'){
        code = `icrobot.motor.turn_left(${SPEED},-1,-1)\n`
    }else if(DIR=='4'){
        code = `icrobot.motor.turn_right(${SPEED},-1,-1)\n`
    }
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_moveDirTime']=function(block){

    // Blockly.Python.definitions_['icrobot'] = "import icrobot";
    let DIR= block.getFieldValue('ONE') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');
    let SEC= Blockly.Python.valueToCode(block, 'THREE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'THREE');


    let code =``
    if(DIR=='1'){
        code=`icrobot.motor.move_forward(${SPEED},duration=${SEC},distance=-1)\n`
    }else if(DIR=='2'){
        code=`icrobot.motor.move_backward(${SPEED},duration=${SEC},distance=-1)\n`
    }else if(DIR=='3'){
        code=`icrobot.motor.turn_left(${SPEED},duration=${SEC},distance=-1)\n`
    }else if(DIR=='4'){
        code=`icrobot.motor.turn_right(${SPEED},duration=${SEC},distance=-1)\n`
    }
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_moveSpeed']=function(block){

    let SPEED1= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let SPEED2= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');


    let code =`icrobot.motor.drive(${SPEED1},${SPEED2})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_moveLeftSpeed']=function(block){

    let PORT= block.getFieldValue('FOUR') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let SEC= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');


    let code =``
    if(PORT=='1'){
        code = `icrobot.motor.m1_drive(${SPEED},duration=${SEC},distance=-1)\n`
    }else{
        code = `icrobot.motor.m2_drive(${SPEED},duration=${SEC},distance=-1)\n`
    }
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_moveLeftForeverSpeed']=function(block){

    let PORT= block.getFieldValue('TWO') || 'False';
    let SPEED= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');


    let code =``
    if(PORT=='1'){
        code = `icrobot.motor.m1_drive(${SPEED},-1,-1)\n`
    }else{
        code = `icrobot.motor.m2_drive(${SPEED},-1,-1)\n`
    }
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_moveStop']=function(block){

    

    let code =`icrobot.motor.move_stop()\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_ledSwitch']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';
    let SWITCH= block.getFieldValue('TWO') || 'False';

    let code = ``
    if(SWITCH=='1'){
        code =`icrobot.led.on(${PORT})\n`
    }else{
        code =`icrobot.led.off(${PORT})\n`
    }

    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_ledCirInit']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';
    let NUM= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');


    let code =`icrobot.light_ring.init(${PORT},${NUM})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_ledCirColor']=function(block){

    let PORT= block.getFieldValue('THREE') || 'False';
    let NUM= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    let COLOR= Blockly.Python.valueToCode(block, 'TWO',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'TWO');

    let rgb=hexToRgb(COLOR)
    let code =`icrobot.light_ring.color(${PORT},(${rgb[0]},${rgb[1]},${rgb[2]}),index=${NUM})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_ledCirStart']=function(block){

    let PORT= block.getFieldValue('TWO') || 'False';
    let SWITCH= block.getFieldValue('ONE') || 'False';
    

    let code =``

    if(SWITCH=='1'){
        code =`icrobot.light_ring.on(${PORT})\n`
    }else{
        code =`icrobot.light_ring.off(${PORT})\n`
    }
    
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_ledCirAllColor']=function(block){

    let PORT= block.getFieldValue('TWO') || 'False';
    let COLOR= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    


    let rgb=hexToRgb(COLOR)
    let code =`icrobot.light_ring.fill_color(${PORT},(${rgb[0]},${rgb[1]},${rgb[2]}))\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_setVol']=function(block){

    let VOL= Blockly.Python.valueToCode(block, 'ONE',Blockly.Python.ORDER_NONE) || Blockly.Python.statementToCode(block,'ONE');
    


    let code =`icrobot.speaker.set_volume(${VOL})\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_musicUntil']=function(block){

    let MUSIC= block.getFieldValue('ONE') || 'False';
    


    let code =`icrobot.speaker.play_music_until_done('/flash/${MUSIC}')\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_music']=function(block){

    let MUSIC= block.getFieldValue('ONE') || 'False';
    


    let code =`icrobot.speaker.play_music('/flash/${MUSIC}')\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_musicStop']=function(block){

    


    let code =`icrobot.speaker.stop_sounds()\n`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return code;
    }else{
        return ''
    }
};

Blockly.Python['ic2007_Ultrasonic']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';


    let code =`icrobot.ultrasonic.get(${PORT})`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};

Blockly.Python['ic2007_Light']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';


    let code =`icrobot.photosensitive.value(${PORT})`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};

Blockly.Python['ic2007_Button']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';


    let code =`icrobot.button.is_pressed(${PORT})`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};

Blockly.Python['ic2007_joystickRepo']=function(block){

    let PORT= block.getFieldValue('TWO') || 'False';
    let XY= block.getFieldValue('ONE') || 'False';


    let code =``
    if(XY=='1'){
        code=`icrobot.joystick.get_x(${PORT})`
    }else{
        code=`icrobot.joystick.get_y(${PORT})`
    }
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};

Blockly.Python['ic2007_Potentiometer']=function(block){

    let PORT= block.getFieldValue('ONE') || 'False';


    let code =`icrobot.potentiometer.value(${PORT})`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};

Blockly.Python['ic2007_sound']=function(block){



    let code =`icrobot.asr.vol()`
    
	let parent=block
    while (parent.getParent()) {
        parent = parent.getParent();
    }
	if(parent.type=='event_when' || parent.type=='procedures_definition'){
        // Blockly.Python.definitions_['icrobot'] = "import icrobot";
        return [code,Blockly.Python.ORDER_NONE];
    }else{
        return ''
    }
};