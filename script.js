let rect = document.querySelector('.center');
window.addEventListener("mousemove", function(dets){
    let valx = gsap.utils.mapRange(0, window.innerWidth, 100 + rect.getBoundingClientRect().width/2, window.innerWidth - (100 + rect.getBoundingClientRect().width/2), dets.clientX);
    gsap.to(rect, {
        left: valx,
        ease: Power4,
    })
})