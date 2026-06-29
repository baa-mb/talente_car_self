input.onButtonPressed(Button.A, function () {
    distanz = 999
    while (distanz > 10) {
        robotbit.MotorRunDual(
        robotbit.Motors.M1A,
        120,
        robotbit.Motors.M2A,
        120
        )
        basic.pause(100)
        distanz = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
        )
    }
    robotbit.MotorStopAll()
})
input.onButtonPressed(Button.B, function () {
    distanz = 999
    for (let index = 0; index < 4; index++) {
        while (distanz > 20) {
            serial.writeValue("x", distanz)
            robotbit.MotorRunDual(
            robotbit.Motors.M1A,
            speed,
            robotbit.Motors.M2A,
            speed
            )
            basic.pause(100)
            distanz = sonar.ping(
            DigitalPin.P1,
            DigitalPin.P2,
            PingUnit.Centimeters
            )
        }
        robotbit.MotorRunDual(
        robotbit.Motors.M1A,
        speed,
        robotbit.Motors.M2A,
        speed * -1
        )
        basic.pause(200)
        distanz = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
        )
        robotbit.MotorStopAll()
    }
})
let distanz = 0
let speed = 0
basic.showIcon(IconNames.Heart)
robotbit.MotorStopAll()
speed = 110
