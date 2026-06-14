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


const storeCards = document.querySelectorAll(".store-card");

storeCards.forEach(card => {

  const header = card.querySelector(".store-header");
  const arrow = card.querySelector(".arrow");

  header.addEventListener("click", () => {

    if(card.classList.contains("active")){

      card.classList.remove("active");
      arrow.innerHTML = "⌄";

    } else {

      storeCards.forEach(item => {

        item.classList.remove("active");

        item.querySelector(".arrow").innerHTML = "⌄";

      });

      card.classList.add("active");
      arrow.innerHTML = "⌃";

    }

  });

});


const cards = document.querySelectorAll(".card");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let activeIndex = 1;

function updateCards() {
  cards.forEach((card, index) => {
    card.classList.remove("active");

    if(index === activeIndex){
      card.classList.add("active");
    }
  });
}

nextBtn.addEventListener("click", () => {
  activeIndex++;

  if(activeIndex >= cards.length){
    activeIndex = 0;
  }

  updateCards();
});

prevBtn.addEventListener("click", () => {
  activeIndex--;

  if(activeIndex < 0){
    activeIndex = cards.length - 1;
  }

  updateCards();
});



const items = document.querySelectorAll(".item");

items.forEach(item => {

  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.02)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
  });

});


document.querySelector('.find-store-btn').addEventListener('click', function() {
    alert('Searching for nearby stores...');
});


window.addEventListener('scroll', function() {
    const footer = document.querySelector('.main-footer');
    if (window.scrollY > 200) {
        footer.style.opacity = '1';
    }
});










