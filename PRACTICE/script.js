let btn = document.querySelector("button");
let full = document.querySelector(".hero");
let loginbtn = document.querySelector(".rnav .login");
let form = document.querySelector("form");
let h2 = document.querySelector("h2");
let inp = document.querySelectorAll("form input");

let change = 0;

btn.addEventListener("click", function() {
    if (change == 0) {
        full.style.right = "0";
        btn.innerHTML = "<i class=ri-close-line></i>"
        change = 1;
    } else {
        btn.innerHTML = "<i class=ri-menu-line></i>"
        full.style.right = "-30%";
        change = 0;
    }
});

loginbtn.addEventListener("click", function(e) {
    e.preventDefault();
    form.style.display = "block";
});

form.addEventListener("submit", () => {
    h2.textContent = "Thank You";
    inp.forEach(function(i) {
        if (i.type !== "submit") {
            i.value = "";
        }
    })
});

let signupbtn = document.querySelector("#signbtn");
let input = document.querySelectorAll("input")
let Sign = document.querySelector(".signup")
let sec = document.querySelector(".sec");
signupbtn.addEventListener("click", (dets) => {
    dets.preventDefault();
    Sign.style.display = "block";
});

let dark = document.getElementById("darky");
dark.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        dark.innerHTML = "<i class=ri-sun-line></i>";
    } else {
        dark.innerHTML = "<i class=ri-moon-fill></i>";
        document.body.style.backgroundColor = "white";
    }
});