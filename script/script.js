// Function to add the "navbarDark" class to the navbar on scroll
function handleNavbarScroll() {
    const header = document.querySelector(".navbar");
    window.onscroll = function () {
        const top = window.scrollY;
        if (top >= 100) {
            header.classList.add("navbarDark");
        } else {
            header.classList.remove("navbarDark");
        }
    };
}

// Function to close the side menu (offcanvas) on small devices after a click on a link
function handleNavbarCollapse() {
    const navLinks = document.querySelectorAll(".nav-link");
    const menu = document.getElementById("navbarOffcanvas");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            // The instance only exists once the menu has been opened on mobile
            const offcanvas = bootstrap.Offcanvas.getInstance(menu);
            if (offcanvas) {
                offcanvas.hide();
            }
        });
    });
}

// Function to dynamically create HTML elements from the JSON file
function createSkillsFromJSON() {
    const container = document.querySelector("#skills .container");
    // A single row: cards wrap automatically (1 per line on mobile, 2 on tablet, 3 on desktop)
    const row = document.createElement("div");
    row.classList.add("row", "justify-content-center");

    // Load the JSON file
    fetch("data/skills.json")
        .then((response) => response.json())
        .then((data) => {
            // Iterate through the JSON data and create HTML elements
            data.forEach((item) => {
                const card = document.createElement("div");
                card.classList.add("col-md-6", "col-lg-4", "mt-4");
                card.innerHTML = `
                    <div class="card skillsText">
                        <div class="card-body">
                            <img src="./images/${item.image}" alt="${item.alt}" loading="lazy" />
                            <h3 class="h4 card-title mt-3">${item.title}</h3>
                            <p class="card-text mt-3">${item.text}</p>
                        </div>
                    </div>
                `;

                row.appendChild(card);
            });
            container.appendChild(row);
        });
}
// Function to dynamically create HTML elements from the JSON file
function createPortfolioFromJSON() {
    const container = document.querySelector("#portfolio .container");
    // A single row: cards wrap automatically (1 per line on mobile, 2 on tablet, 3 on desktop)
    const row = document.createElement("div");
    row.classList.add("row", "justify-content-center");

    // Load the JSON file
    fetch("data/portfolio.json")
        .then((response) => response.json())
        .then((data) => {
            // Iterate through the JSON data and create HTML elements
            data.forEach((item) => {
                const card = document.createElement("div");
                card.classList.add("col-md-6", "col-lg-4", "mt-4");

                // Downloadable files get the "download" attribute, external links open in a new tab
                let linkAttributes = "";
                if (item.download) {
                    linkAttributes = " download";
                } else if (item.link.startsWith("http")) {
                    linkAttributes = ' target="_blank" rel="noopener noreferrer"';
                }

                card.innerHTML = `
                    <div class="card portfolioContent">
                    <img class="card-img-top" src="images/${item.image}" alt="${item.alt}" width="800" height="317" loading="lazy">
                    <div class="card-body">
                        <h3 class="h4 card-title">${item.title}</h3>
                        <p class="card-text">${item.text}</p>
                        <div class="text-center">
                            <a href="${item.link}" class="btn btn-success"${linkAttributes}>${item.linkText}</a>
                        </div>
                    </div>
                </div>
                `;

                row.appendChild(card);
            });
            container.appendChild(row);
        });
}

// Call the functions to execute the code
handleNavbarScroll();
handleNavbarCollapse();
createSkillsFromJSON();
createPortfolioFromJSON();
