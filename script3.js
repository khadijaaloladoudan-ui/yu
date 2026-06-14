
document.querySelectorAll('.book-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const experienceName = e.target.parentElement.querySelector('h3').innerText;
        
        
        alert('Redirecting to booking for: ${experienceName}');

    });
});

console.log("Experiences Section UI is ready.");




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




document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.tradition-item');

    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease-out';
        observer.observe(item);
    });
});
