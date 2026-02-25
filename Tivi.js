class Tivi{
    constructor(){
        this.chanel=1
        this.volumbe=10
        this.status=false
    }
  turnOn(){
         this.status=true
      console.log("Tv On")
  }
  turnOff(){
        this.status=false
      console.log("Tv Off")
  }
  setChanel(chanel){
        if(this.status) {
            this.chanel = chanel
            console.log("Đã chuyển sang kênh " + this.chanel)
        }else{
            console.log("TV đang tắt  ")
        }
  }
  setVolume(volume){
        if(this.status) {
            this.volumbe=volume
            console.log("Đã chuyển đổi âm lượng đến " +this.volumbe)
        }else{
            console.log("TV đang tắt  ")
        }


}
}