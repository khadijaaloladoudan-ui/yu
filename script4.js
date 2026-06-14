document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.categories button');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            button.classList.add('active');
            console.log('Selected Category:', button.innerText);
        });
    });

    const readMoreButtons = document.querySelectorAll('.read-more');
    readMoreButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Opening full article...');
        });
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
