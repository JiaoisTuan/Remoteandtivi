class Remote {
    constructor(model) {
        this.model = model
    }

    turnOn(tivi) {
        tivi.turnOn()
    }
    turnOff(tivi) {
        tivi.turnOff()
    }
    changeChanel(tv,chanel){
        tv.setChanel(chanel)
    }
    ChangeVolume(tv,volume) {
        tv.setVolume(volume)
    }
}