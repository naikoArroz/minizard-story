const mscplayer = document.getElementById("musicplayer")
const msccontrol = document.getElementById("msccontrol")

const title = document.getElementById("big-title")

title.addEventListener("click", () => {

    title.textContent = "The Story of Minizard ;P"

})

/*msccontrol.addEventListener("click", () => {

    let used = false

    if (mscplayer.paused)
    {
        mscplayer.play()
        msccontrol.textContent = "pause"

    }else{

        mscplayer.pause()
        msccontrol.textContent = "play"

    }
    

}) */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide")
    }, 2500);

})