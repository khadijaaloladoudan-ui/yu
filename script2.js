
document.querySelectorAll('.btn-call').forEach(button => {
    button.addEventListener('click', function() {
        const storeName = this.closest('.card-content').querySelector('h3').innerText;
        console.log("Calling: " + storeName);
    });
});


const langBtn = document.getElementById("langBtn");
const dropdown = document.getElementById("dropdown");

langBtn.addEventListener("click", () => {

  if(dropdown.style.display === "block"){
    dropdown.style.display = "none";
  } else {
    dropdown.style.display = "block";
  }

});

window.addEventListener("click", (e) => {

  if(!e.target.closest(".language-box")){
    dropdown.style.display = "none";
  }

});


const circleBtn = document.querySelector(".circle-btn");

circleBtn.addEventListener("mouseenter", () => {

  circleBtn.style.transform = "translateY(-50%) scale(1.1)";

});

circleBtn.addEventListener("mouseleave", () => {

  circleBtn.style.transform = "translateY(-50%) scale(1)";

});






