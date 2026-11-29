// ================= MENU =================

let menuBtn = document.getElementById("menuBtn");
let navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

});


// ================= DARK / LIGHT MODE =================

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "🌙";

    } else {

        themeBtn.textContent = "☀️";

    }

});


// ================= POPUP =================

let popup = document.getElementById("popup");
let closePopup = document.getElementById("closePopup");
let popupOk = document.getElementById("popupOk");


// Admission button

document.getElementById("admissionBtn").addEventListener("click", function () {

    popup.style.display = "flex";

    document.getElementById("popupText").textContent =
        "Admission forms for Session 2026-27 are now open. Please contact the school office for more information.";

});


// Admission details button

document.getElementById("admissionInfo").addEventListener("click", function () {

    popup.style.display = "flex";

    document.getElementById("popupText").textContent =
        "Admissions are open from Nursery to Class 12. Contact the school office for admission details.";

});


// Close popup

closePopup.addEventListener("click", function () {

    popup.style.display = "none";

});


// OK button

popupOk.addEventListener("click", function () {

    popup.style.display = "none";

});


// Close popup by clicking outside

window.addEventListener("click", function (event) {

    if (event.target === popup) {

        popup.style.display = "none";

    }

});


// ================= LEARN MORE BUTTON =================

let learnButtons = document.querySelectorAll(".learnBtn");

learnButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        popup.style.display = "flex";

        document.getElementById("popupText").textContent =
            "Our classes focus on academic learning, activities, discipline and overall development of students.";

    });

});


// ================= NOTICE BUTTON =================

document.getElementById("noticeBtn").addEventListener("click", function () {

    popup.style.display = "flex";

    document.getElementById("popupText").textContent =
        "Latest Notice: Parent-Teacher Meeting and Annual Sports Day information is available on the school notice board.";

});

// ================= CONTACT FORM =================

let submissions = [];

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let formMessage = document.getElementById("formMessage");


    if (name === "" || email === "" || message === "") {

        formMessage.style.color = "#e50914";

        formMessage.textContent =
            "Please fill all the fields.";

        return;
    }


    // Data ko array mein add karna
    let userData = {
        name: name,
        email: email,
        message: message
    };

    submissions.push(userData);


    // Console mein complete array show karna
    console.log("Submitted Data:");
    console.log(submissions);


    // Success message
    formMessage.style.color = "#4caf50";

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been submitted successfully.";


    // Form clear karna
    contactForm.reset();

});



// ================= BACK TO TOP =================

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================= COUNTER ANIMATION =================

let counters = document.querySelectorAll(".counter");

counters.forEach(function (counter) {

    let target = Number(counter.getAttribute("data-target"));

    let count = 0;

    let speed = target / 50;


    function updateCounter() {

        count = count + speed;

        if (count < target) {

            counter.textContent = Math.floor(count);

            setTimeout(updateCounter, 30);

        } else {

            counter.textContent = target;

        }

    }


    updateCounter();

});