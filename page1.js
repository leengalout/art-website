const slides = document.querySelectorAll (".hero .slide") ;
const nextBtn = document.querySelector(".arrow-right");
const prevBtn = document.querySelector(".arrow-left") ;
let current=0 ;
function showSlide (index){
    slides.forEach (slide => slide.classList.remove("active")) ;
    slides[index].classList.add("active")
}
nextBtn.addEventListener("click" , () => {
    current = (current+1)% slides.length ;
    showSlide(current);
}) ;
prevBtn.addEventListener("click" , () => {
    current = (current - 1 + slides.length) % slides.length ;
    showSlide(current);
}) ;
setInterval(() => {
    current = (current + 1)% slides.length ;
    showSlide(current);
 } , 5000);