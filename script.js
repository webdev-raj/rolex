import Lenis from 'lenis'
import { gsap } from 'gsap/gsap-core';
import { ScrollTrigger } from 'gsap/all';
const lenis = new Lenis();
gsap.registerPlugin(ScrollTrigger)
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

function heroAnimation() {
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#heroBg",
            scroller: "body",
            start: "16% 0%",
            end: "90% 0%",
            scrub: 4
        }
    })
    tl.to("#heroBg", {
        rotate: "7deg",
        duration: 0.7,
    }, "duo")
    tl.to("#heroOverlay", {
        backgroundColor: "black",
        duration: 0.7,
    }, "duo")
    let tl2 = gsap.timeline()
    tl2.from("#heroBg", {
        opacity: 0
    })
    tl2.from("header", {
        y: -100,
        duration: 0.7,
    }, "both")
    tl2.from("#heroFooter", {
        y: 100,
        duration: 0.7
    }, "both")
    tl2.from("#heroDts h1", {
        y: "100%",
        duration: 0.7
    })
    tl2.from("#heroDts p", {
        opacity: 0,
        duration: 0.7
    })
    let tl3 = gsap.timeline({

        scrollTrigger: {

        }
    })

}
heroAnimation()