const mscplayer = document.getElementById("musicplayer")
const msccontrol = document.getElementById("msccontrol")

msccontrol.addEventListener("click", () => {

    let used = false

    if (mscplayer.paused)
    {
        mscplayer.play()
        msccontrol.textContent = "pause"

    }else{

        mscplayer.pause()
        msccontrol.textContent = "play"

    }
    

})

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide")
    }, 2500);

})