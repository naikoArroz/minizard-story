const mscplayer = document.getElementById("musicplayer")
const msccontrol = document.getElementById("msccontrol")

const title = document.getElementById("big-title")

title.addEventListener("click", () => {

    title.textContent = "The Story of Minizard ;P"

})

const observer = new IntersectionObserver((entrys) => {

    entrys.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active')
            observer.unobserve(entry.target)

        }

    })

}, {

    threshold: 0.2

})

document.querySelectorAll('.spawn').forEach((element) => {

    observer.observe(element)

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

const sections = document.querySelectorAll('.section')

const observer_ = new IntersectionObserver((entrys) => {

    entrys.forEach(entry => {

        if (entry.isIntersecting) {

            const newcolor = entry.target.getAttribute('data-bg')
            document.body.style.backgroundColor = newcolor

        }

    })

}, {

    threshold: 0.5

})

sections.forEach(section => observer_.observe(section))