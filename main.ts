basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        basic.showString("Habitants de bagdad")
    } else {
        for (let index = 0; index < 4; index++) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . . . .
                . . . . .
                . # . . .
                `)
        }
    }
})
