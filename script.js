/* =========================
   LOADING SCREEN
========================= */

window.addEventListener("load", function(){

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1800);

});


/* =========================
   TYPING EFFECT
========================= */

const typingText = "Riyaziyyatı Sevərək Öyrən";

let typingIndex = 0;

function typeWriter(){

    if(typingIndex < typingText.length){

        document.getElementById("typing-text").innerHTML += typingText.charAt(typingIndex);

        typingIndex++;

        setTimeout(typeWriter, 80);

    }

}

typeWriter();



/* =========================
   INSTAGRAM BUTTON
========================= */

function openInstagram(){

    window.open(
        "https://instagram.com/math_byaytennn",
        "_blank"
    );

}



/* =========================
   BOOKING POPUP
========================= */

const bookingModal = document.getElementById("booking-modal");

const closeModal = document.getElementById("close-modal");

function openBooking(){

    bookingModal.style.display = "flex";

}

closeModal.addEventListener("click", function(){

    bookingModal.style.display = "none";

});

window.addEventListener("click", function(event){

    if(event.target == bookingModal){

        bookingModal.style.display = "none";

    }

});



/* =========================
   FORM VALIDATION
========================= */

const submitButton = document.querySelector(".modal-content button");

const inputs = document.querySelectorAll(".modal-content input");

submitButton.addEventListener("click", function(){

    let name = inputs[0].value;
    let phone = inputs[1].value;

    if(name === "" || phone === ""){

        alert("Zəhmət olmasa bütün xanaları doldurun.");

        return;

    }

    alert("Müraciətiniz qəbul edildi 🙂");

    inputs[0].value = "";
    inputs[1].value = "";

    bookingModal.style.display = "none";

});



/* =========================
   REVIEW SLIDER
========================= */

const reviews = [

"“İzah üsulu çox sadə və aydındır.”",

"“Qısa müddətdə nəticəm ciddi yüksəldi.”",

"“Riyaziyyatdan artıq qorxmuram.”",

"“Dərslər çox rahat və maraqlıdır.”",

"“İlk dəfə mövzuları həqiqətən başa düşürəm.”"

];

let reviewIndex = 0;

function changeReview(){

    reviewIndex++;

    if(reviewIndex >= reviews.length){

        reviewIndex = 0;

    }

    document.getElementById("review-text").innerText = reviews[reviewIndex];

}

setInterval(changeReview, 3500);



/* =========================
   COUNTER ANIMATION
========================= */

let studentCount = 0;
let successCount = 0;
let experienceCount = 0;

const studentCounter = document.getElementById("student-counter");
const successCounter = document.getElementById("success-counter");
const experienceCounter = document.getElementById("experience-counter");

let counterInterval = setInterval(() => {

    if(studentCount < 250){

        studentCount += 5;
        studentCounter.innerText = studentCount + "+";

    }

    if(successCount < 95){

        successCount += 1;
        successCounter.innerText = successCount + "%";

    }

    if(experienceCount < 100){

        experienceCount += 2;
        experienceCounter.innerText = experienceCount + "%";

    }

    if(studentCount >= 250 && successCount >= 95 && experienceCount >= 100){

        clearInterval(counterInterval);

    }

}, 40);



/* =========================
   SCROLL PROGRESS BAR
========================= */

window.addEventListener("scroll", function(){

    let scrollTop = document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / height) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});



/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach((el) => observer.observe(el));



/* =========================
   MOBILE MENU
========================= */

const menuButton = document.getElementById("menu-button");

const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function(){

    if(navLinks.style.display === "block"){

        navLinks.style.display = "none";

    }

    else{

        navLinks.style.display = "block";

        navLinks.style.position = "absolute";
        navLinks.style.top = "80px";
        navLinks.style.right = "20px";
        navLinks.style.background = "#111827";
        navLinks.style.padding = "20px";
        navLinks.style.borderRadius = "15px";

    }

});
const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", function () {

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if(name === "" || phone === ""){
      alert("Bütün xanaları doldurun");
      return;
  }

  const lessonsRef = window.ref(window.database, "students");

  window.push(lessonsRef, {
      ad: name,
      telefon: phone,
      tarix: new Date().toLocaleString()
  });

  alert("Qeydiyyat uğurla göndərildi");

});