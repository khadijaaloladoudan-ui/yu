document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = document.querySelector('.send-btn');
        btn.innerText = 'Sending...';
        btn.style.opacity = '0.7';

        setTimeout(() => {
            alert('Thank you! Your message has been sent successfully.');
            btn.innerText = 'Send message';
            btn.style.opacity = '1';
            form.reset();
        }, 1500);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.map-banner');
    
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(20px)';
    banner.style.transition = 'all 1s ease-out';

    setTimeout(() => {
        banner.style.opacity = '1';
        banner.style.transform = 'translateY(0)';
    }, 300);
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
