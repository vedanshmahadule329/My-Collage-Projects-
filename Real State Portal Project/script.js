// Property Data

const properties = [
    {
        id: 1,
        name: "Luxury Modern Villa",
        location: "Dharampeth, Nagpur",
        price: 8500000,
        displayPrice: "₹85 Lakh",
        bhk: 4,
        type: "sale",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        description: "Beautiful modern villa with spacious rooms, garden and premium interiors."
    },

    {
        id: 2,
        name: "Premium Family Apartment",
        location: "Manish Nagar, Nagpur",
        price: 6500000,
        displayPrice: "₹65 Lakh",
        bhk: 3,
        type: "sale",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        description: "A comfortable family apartment with modern facilities and a beautiful interior."
    },

    {
        id: 3,
        name: "Modern City Flat",
        location: "Hingna, Nagpur",
        price: 15000,
        displayPrice: "₹15,000/month",
        bhk: 2,
        type: "rent",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
        description: "A stylish apartment available for rent with a comfortable living space."
    },

    {
        id: 4,
        name: "Elegant Luxury House",
        location: "Civil Lines, Nagpur",
        price: 12000000,
        displayPrice: "₹1.2 Crore",
        bhk: 4,
        type: "sale",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        description: "Elegant house with premium design, spacious rooms and modern amenities."
    },

    {
        id: 5,
        name: "Affordable Apartment",
        location: "Wardha Road, Nagpur",
        price: 12000,
        displayPrice: "₹12,000/month",
        bhk: 2,
        type: "rent",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
        description: "Affordable and comfortable apartment suitable for small families."
    },

    {
        id: 6,
        name: "Premium 3 BHK Flat",
        location: "Besa, Nagpur",
        price: 7200000,
        displayPrice: "₹72 Lakh",
        bhk: 3,
        type: "sale",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
        description: "Premium 3 BHK flat with modern interiors and a peaceful environment."
    }
];


// Favorite Properties

let favorites = [];


// Display Properties

function displayProperties(list) {

    const grid = document.getElementById("propertyGrid");
    const noResults = document.getElementById("noResults");

    grid.innerHTML = "";

    if (list.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    list.forEach(function(property) {

        const isFavorite = favorites.includes(property.id);

        const card = document.createElement("div");
        card.className = "property-card";

        card.innerHTML = `
            <img src="${property.image}"
                 alt="${property.name}"
                 class="property-image">

            <div class="property-info">

                <h3>${property.name}</h3>

                <p class="property-location">
                    📍 ${property.location}
                </p>

                <p class="property-price">
                    ${property.displayPrice}
                </p>

                <div class="property-meta">
                    <span>${property.bhk} BHK</span>
                    <span>${property.type === "sale" ? "For Sale" : "For Rent"}</span>
                </div>

                <div class="card-actions">
                    <button class="details-btn"
                        onclick="showDetails(${property.id})">
                        View Details
                    </button>

                    <button class="favorite-btn ${isFavorite ? "active" : ""}"
                        onclick="toggleFavorite(${property.id})"
                        aria-label="Add to favorites">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>

            </div>
        `;

        grid.appendChild(card);
    });
}


// Search and Filter

function filterProperties() {

    const location = document
        .getElementById("location")
        .value.toLowerCase().trim();

    const type = document.getElementById("type").value;

    const bhk = document.getElementById("bhk").value;

    const filtered = properties.filter(function(property) {

        const locationMatch =
            property.location.toLowerCase().includes(location);

        const typeMatch =
            type === "all" || property.type === type;

        const bhkMatch =
            bhk === "all" || property.bhk === Number(bhk);

        return locationMatch && typeMatch && bhkMatch;
    });

    displayProperties(filtered);
}


// Live Location Search

document.getElementById("location")
    .addEventListener("input", filterProperties);


// Favorite Function

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(function(item) {
            return item !== id;
        });

    } else {

        favorites.push(id);

    }

    filterProperties();
}


// Property Details

function showDetails(id) {

    const property = properties.find(function(item) {
        return item.id === id;
    });

    if (!property) return;

    const modalDetails = document.getElementById("modalDetails");

    modalDetails.innerHTML = `
        <h2>${property.name}</h2>

        <img src="${property.image}" alt="${property.name}">

        <h3 class="property-price">
            ${property.displayPrice}
        </h3>

        <p>📍 Location: ${property.location}</p>

        <p>🏠 Bedrooms: ${property.bhk} BHK</p>

        <p>Property Type:
            ${property.type === "sale" ? "For Sale" : "For Rent"}
        </p>

        <p>${property.description}</p>

        <a href="#contact" class="primary-btn"
           onclick="closeModal()">
           Contact Us
        </a>
    `;

    document.getElementById("propertyModal")
        .classList.add("show");
}


// Close Modal

function closeModal() {

    document.getElementById("propertyModal")
        .classList.remove("show");
}


// Close modal when clicking outside

document.getElementById("propertyModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal();
        }

    });


// Close modal with Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


// Contact Form

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const message = document.getElementById("formMessage");

        message.textContent =
            "Thank you, " + name +
            "! Your demo enquiry has been received.";

        this.reset();

    });


// Show all properties when website loads

displayProperties(properties);