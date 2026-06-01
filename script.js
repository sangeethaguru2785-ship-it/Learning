const errorLinks = document.querySelectorAll(".error-link");
const errorPage = document.getElementById("errorPage");

errorLinks.forEach(link => {
link.addEventListener("click", function(e){
e.preventDefault();
errorPage.style.display = "flex";
document.body.style.overflow = "hidden";
});
});

function goHome(){
errorPage.style.display = "none";
document.body.style.overflow = "auto";
window.scrollTo({
top:0,
behavior:"smooth"
});
}