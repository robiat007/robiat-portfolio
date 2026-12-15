
// 1. MOBILE NAVIGATION MENU

const navLinks = document.querySelector(".nav-links");

const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.classList.add("menu-button");

document.querySelector(".navbar").appendChild(menuButton);

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// 2. DYNAMIC COPYRIGHT YEAR

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()} Robiat Kareem.
    All Rights Reserved.</p>
`;

// 3. TYPING ANIMATION

const roles = [
    "Computer Science Student",
    "Aspiring Software Developer",
    "Technology Enthusiast"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

const roleElement = document.querySelector(".hero h2");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting === false) {

        roleElement.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        roleElement.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();