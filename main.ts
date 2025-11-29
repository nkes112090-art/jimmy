input.onButtonPressed(Button.A, function () {
    basic.showString("jimmy")
})
input.onButtonPressed(Button.B, function () {
    serial.redirectToUSB()
    input.calibrateCompass()
})
basic.forever(function () {
	
})
