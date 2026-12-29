// STEP 1 : DOM SELECTION
// 1. Select Theme button
const themeButton= document.getElementById("theme-toggle");
// 2.Select Moble Menu Button
const menuButton= document.getElementById("menu-toggle");
// 3.Select Navigation Menu
const navigation = document.getElementById("nav-links");
// 4.Select All Navigation Links
const navlinks= document.querySelectorAll(".nav-link");
// 5.Select Contact Form
const contactForm = document.querySelector(".contact-form form");
const heroHeading = document.querySelector(".hero-content h1")

// CONSOLE OUTPUT
console.log("Theme Button: ",themeButton);
console.log("Menu Button: ",menuButton);
console.log("Navigation: " , navigation);
console.log("Navigation links: ",navlinks);
console.log("Contact Form: ",contactForm);
console.log("Hero Heading: ", heroHeading);


// MOBILE NAVIGATION MENU
menuButton.addEventListener("click",function(){
    navigation.classList.toggle("show");
});

navlinks.forEach(function(link){
    link.addEventListener("click",function(){
        navigation.classList.remove("show");
    });
});

// ACTIVE NAVIGATION LINKS

navlinks.forEach(function(link){
    link.addEventListener("click",function(){
    navlinks.forEach(function(navlink){
         navlink.classList.remove("active");
        });
        link.classList.add("active");
    });
});


// SCROLL TO TOP BUTTON
const scrollTopButtom=document.createElement("button");
scrollTopButtom.textContent="⬆";
scrollTopButtom.classList.add("scroll-top-btn");
document.body.appendChild(scrollTopButtom);

// SCROLL /HIDE BUTTON ON SCROLL
window.addEventListener("scroll",function(){
    if(window.scrollY>300){
        scrollTopButtom.classList.add("show");
    }
    else{
        scrollTopButtom.classList.remove("show");
    }
});
// SCROLL TO TOP ON CLICK
scrollTopButtom.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

// SCROLL REVEAL ANIMATION
// STEP 7: SCROLL REVEAL ANIMATION

const revealSections = document.querySelectorAll(
    ".about-section, .education-section, .skills-section, .projects-section, .contact-section"
);

revealSections.forEach(function(section) {
    section.classList.add("reveal-section");
});

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
        }

    });

}, {
    threshold: 0.15
});

revealSections.forEach(function(section) {
    revealObserver.observe(section);
});

// ACTIVE SECTION ON SCROLL

const pageSection = document.querySelectorAll(
    "#home, #about, #education, #skills, #projects, #contact"
);

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            navlinks.forEach(function(link) {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.nav-link[href="#' + entry.target.id + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, {
    threshold: 0.3
});

pageSection.forEach(function(section) {
    sectionObserver.observe(section);
});

// SMOOTH SCROLLING
navlinks.forEach(function(link){
    link.addEventListener("click",function(event){
        event.preventDefault();
        const targetId = link.getAttribute("href");
        const targetSection=document.querySelector(targetId);
        if(targetSection){
            targetSection.scrollIntoView({
                behavior:"smooth"
            });
        }
    
    });
});
// =================================
// STEP 10: THEME + LOCAL STORAGE
// =================================

// Load Saved Theme
const savedTheme = localStorage.getItem("theme");

// Apply Saved Theme
if (savedTheme === "light") {

    document.body.classList.add("light-theme");
    themeButton.textContent = "🌙";

} else {

    document.body.classList.remove("light-theme");
    themeButton.textContent = "☀️";

}

// Theme Toggle Button
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {

        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");

    } else {

        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");

    }

});

// STEP 11: CONTACT FORM UX IMPROVEMENT

// Select Submit Button
const submitButton = contactForm.querySelector("button");

// Create Form Message
const formMessage = document.createElement("p");

formMessage.classList.add("form-message");

contactForm.appendChild(formMessage);


// CONTACT FORM SUBMIT
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // GET INPUT VALUES
    const name = contactForm.querySelector('input[placeholder="Your Name"]').value.trim();

    const email = contactForm.querySelector('input[type="email"]').value.trim();

    const subject = contactForm.querySelector('input[placeholder="Subject"]').value.trim();

    const message = contactForm.querySelector("textarea").value.trim();


    // CHECK EMPTY FIELDS
    if (name === "" || email === "" || subject === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";
        formMessage.className = "form-message error-message";

        return;
    }


    // VALIDATE EMAIL
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";
        formMessage.className = "form-message error-message";

        return;
    }


    // SHOW SUCCESS MESSAGE
    formMessage.textContent = "Your form details are valid! Backend connection is still pending.";

    formMessage.className = "form-message success-message";

    contactForm.reset();

});
