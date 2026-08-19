const box=document.querySelector(".box");
box.addEventListener("mouseenter",function(){
    box.style.background ="red";
});
box.addEventListener("mouseleave",function(){
    box.style.background ="blue";
});