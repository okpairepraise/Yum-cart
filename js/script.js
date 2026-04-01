"use strict";

const restaurants = [
  {
    name: "Red Pepper",
    description: "Affordable Delicious Nigerian Staples",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.6,
    time: "30-45 min",
    price: "$",
  },
  {
    name: "Quick Eats",
    description: "Set Breakfast Meals Daily",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.5,
    time: "15-25 min",
    price: "$",
  },
  {
    name: "Mr. Eats",
    description: "Delicious & affordable favorites",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.7,
    time: "20-30 min",
    price: "$$",
  },
  {
    name: "Spice Route",
    description: "Authentic Indian curries",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.9,
    time: "35-50 min",
    price: "$$$",
  },
  {
    name: "Burger & Co.",
    description: "Gourmet burgers & shakes",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.6,
    time: "25-40 min",
    price: "$$",
  },
  {
    name: "Sushi Master",
    description: "Fresh Japanese sushi",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.8,
    time: "30-45 min",
    price: "$$$",
  },
  {
    name: "Mama's Kitchen",
    description: "Home-style comfort food",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.7,
    time: "20-35 min",
    price: "$$",
  },
  {
    name: "Pizza Palace",
    description: "Wood-fired artisan pizzas",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.5,
    time: "25-40 min",
    price: "$$",
  },
  {
    name: "Taco Fiesta",
    description: "Authentic Mexican tacos",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.6,
    time: "15-25 min",
    price: "$",
  },
  {
    name: "Green Bowl",
    description: "Healthy salads & bowls",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.7,
    time: "10-20 min",
    price: "$$",
  },
  {
    name: "Seafood Shack",
    description: "Fresh ocean catches",
    image:
      "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.8,
    time: "30-50 min",
    price: "$$$",
  },
  {
    name: "Noodle House",
    description: "Asian noodles & dim sum",
    image:
      "https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.5,
    time: "20-35 min",
    price: "$$",
  },
  {
    name: "Sweet Tooth",
    description: "Desserts & ice cream",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.9,
    time: "10-20 min",
    price: "$",
  },
  {
    name: "Grill Master",
    description: "BBQ ribs & smoked meats",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.7,
    time: "35-55 min",
    price: "$$$",
  },
  {
    name: "Vegan Vibes",
    description: "Plant-based delicious meals",
    image:
      "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.6,
    time: "15-25 min",
    price: "$$",
  },
  {
    name: "Chicken Republic",
    description: "Crispy fried chicken",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.5,
    time: "20-30 min",
    price: "$",
  },
  {
    name: "Pasta Paradise",
    description: "Handmade pasta specialties",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
    badge: "featured",
    rating: 4.8,
    time: "25-40 min",
    price: "$$$",
  },
  {
    name: "Smoothie Bar",
    description: "Fresh juices & smoothies",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop",
    badge: "new",
    rating: 4.7,
    time: "5-15 min",
    price: "$",
  },
  {
    name: "Steak House",
    description: "Premium cuts & fine dining",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop",
    badge: "popular",
    rating: 4.9,
    time: "40-60 min",
    price: "$$$$",
  },
];

const track = document.getElementById("sliderTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("sliderDots");

let index = 0;

function render() {
  track.innerHTML = restaurants
    .map((r) => {
      const badgeClass =
        r.badge === "popular"
          ? "badge-popular"
          : r.badge === "new"
            ? "badge-new"
            : "badge-featured";

      return `
        <div class="restaurant-card">
          <div class="card-image-wrapper">
            <img src="${r.image}" alt="${r.name}" class="restaurant-image">
            <span class="card-badge ${badgeClass}">${r.badge}</span>
            <div class="card-rating">
              <svg class="star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              ${r.rating}
            </div>
          </div>

          <div class="restaurant-info">
            <h3 class="restaurant-name">${r.name}</h3>
            <p class="restaurant-description">${r.description}</p>
            <div class="card-footer">
              <div class="delivery-time">
                <svg class="delivery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                ${r.time}
              </div>
              <span class="price-range">${r.price}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function createCard(restaurant) {
  const badgeClass =
    restaurant.badge === "popular"
      ? "badge-popular"
      : restaurant.badge === "new"
        ? "badge-new"
        : "badge-featured";
}

function update() {
  track.style.transform = `translateX(-${index * 220}px)`;

  dotsContainer.innerHTML = restaurants
    .map(
      (_, i) =>
        `<span class="dot ${i === index ? "active" : ""}" onclick="go(${i})"></span>`,
    )
    .join("");
}

function next() {
  index = (index + 1) % restaurants.length;
  update();
}

setInterval(() => {
  next();
}, 3000);

function prev() {
  index = (index - 1 + restaurants.length) % restaurants.length;
  update();
}

function go(i) {
  index = i;
  update();
}

nextBtn.onclick = next;
prevBtn.onclick = prev;
window.go = go;

render();
update();

const productCards = document.querySelector(".product-cards");
const cards = document.querySelectorAll(".prod-card");
const productDots = document.querySelectorAll(".product-dots .dot");

let productIndex = 0;
const totalCards = cards.length;
const visibleCards = 4;
const cardWidth = cards[0].offsetWidth + 34;
let productInterval;
let product_slide = true;

function updateslider() {
  if (!product_slide) return;
  productCards.style.transform = `translateX(-${productIndex * cardWidth}px)`;
  updateDots();
}

function updateDots() {
  productDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === productIndex);
  });
}

function nextProduct() {
  if (!product_slide) return;

  if (productIndex < totalCards - visibleCards) {
    productIndex++;
  } else {
    productIndex = 0;
  }
  updateslider();
}

productDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    if (!product_slide) return;
    productIndex = index;
    updateslider();
  });
});

function startProductSlider() {
  productInterval = setInterval(nextProduct, 5000);
}

function stopProductSlider() {
  clearInterval(productInterval);
}

function mediaProductSlider() {
  if (window.innerWidth <= 500) {
    product_slide = false;
    stopProductSlider();

    productCards.style.transform = "translateX(0)";
  } else {
    if (!product_slide) {
      product_slide = true;
      startProductSlider();
    }
  }
}

startProductSlider();
mediaProductSlider();

let scroll2 = 0;
window.addEventListener("scroll", () => {
  const scroll = window.scrollY || window.pageYOffset;
  const header = document.querySelector("nav");

  if (scroll < scroll2) {
    header.classList.remove("active");
  } else {
    header.classList.add("active");
  }
  scroll2 = scroll;
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-menu");
const navBackground = document.querySelector(".nav-background");
const body = document.querySelector("body");
const navBackground2 = document.querySelector(".nav-background2");


function toogle(){
  menuBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
  navBackground.classList.toggle("active");
  navBackground2.classList.toggle("active");
  body.classList.toggle("active");
}

menuBtn.addEventListener("click", () => {
  toogle()
});

const product=document.getElementById("products")

product.addEventListener("click", () => {
  toogle();
  product.style.color="grey"
})