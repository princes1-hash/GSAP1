function page1Animation(){
    var tl=gsap.timeline();
tl.from(".nav-part1",{
    y:-30,
    delay:0.2,
    opacity:0,
    duration:0.5
})
tl.from(".nav-part2 h3,.btn1",{
    y:-30,
    opacity:0,
    stagger:0.2,
    duration:0.4
})
tl.from(".section1-part1 h1",{
    x:-30,
    opacity:0,
    duration:0.5

})
tl.from(".section1-part1 p",{
    x:-30,
    opacity:0,
    duration:0.5

})
tl.from(".section1-part1 button",{
    y:10,
    opacity:0,
    duration:0.35

})
tl.from(".section1-part2 img",{
    x:20,
    opacity:0,
    duration:0.8

},"-=0.5")
tl.from(".section1-bottom img",{
    y:-20,
    opacity:0,
    stagger:0.2,
    duration:1,
},"-=0.3")
}

function page2Animation(){
    var tl2=gsap.timeline(
    {
        scrollTrigger:{
            trigger:".container",
            scroller:"body",
           scrub:2,
            start:"top 65%",
            end:"top 0%"
        
    }
    }
);
tl2.from(".service",{
    opacity:0,
    y:30,
    
})
tl2.from(".box1.right1",{
    opacity:0,
    x:-300,
    duration:1
    
},"anim1")
tl2.from(".box1.left1",{
    opacity:0,
    x:300,
    duration:1
    
},"anim1")

tl2.from(".box1.right2", {
    opacity: 0,
    x: -300,
    duration: 1
}, "midPoint-=0.6")

tl2.from(".box1.left2", {
    opacity: 0,
    x: 300,
    duration: 1
}, "midPoint-=0.6")
}

function page3animation(){
    var tl3=gsap.timeline(
    {
        scrollTrigger:{
            trigger:".section3",
            scroller:"body",
           start:"top 60%",
           end:"top 0"
           
        
    }
    })
tl3.from(".section3",{
    y:30,
    opacity:0,
    duration:0.2
    
}
    )
    
   
}

page1Animation()
page2Animation()
page3animation()