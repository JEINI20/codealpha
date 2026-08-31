// Get gallery elements

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");


// Store image elements

let images = [];

let currentIndex = 0;


// Open lightbox

galleryItems.forEach((item, index) => {

    const img = item.querySelector("img");

    images.push(img.src);

    item.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.classList.add("show");

    });

});


// Show selected image

function showImage() {

    lightboxImg.src = images[currentIndex];

}


// Next image

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();

});


// Previous image

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();

});


// Close lightbox

closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("show");

});


// Close when clicking outside image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.classList.remove("show");

    }

});


// Category filtering

const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        const filter = button.dataset.filter;


        galleryItems.forEach(item => {

            const category = item.dataset.category;


            if (filter === "all" || category === filter) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});