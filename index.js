// Navbar + Forms
const LoginBtn = document.getElementById("LoginBtn");
const SignBtn = document.getElementById("SignBtn");
const LoginForm = document.getElementById("LoginForm");
const signupForm = document.getElementById("signupForm");
const overlay = document.getElementById("overlay");
const menuIcon = document.getElementById("menuIcon");
const menuDropdown = document.getElementById("menuDropdown");

function openLogin() {
    LoginForm.style.display = "block";
    signupForm.style.display = "none";
    overlay.style.display = "block";
}

function openSignup() {
    signupForm.style.display = "block";
    LoginForm.style.display = "none";
    overlay.style.display = "block";
}

LoginBtn.addEventListener("click", openLogin);
SignBtn.addEventListener("click", openSignup);
document.getElementById("LoginBtnMobile").addEventListener("click", () => {
    menuDropdown.style.display = "none";
    openLogin();
});
document.getElementById("SignBtnMobile").addEventListener("click", () => {
    menuDropdown.style.display = "none";
    openSignup();
});

overlay.addEventListener("click", () => {
    LoginForm.style.display = "none";
    signupForm.style.display = "none";
    overlay.style.display = "none";
});

menuIcon.addEventListener("click", () => {
    menuDropdown.style.display = menuDropdown.style.display === "block" ? "none" : "block";
});

// Image Upload
const dropBtn = document.getElementById("dropBtn");
const dropContent = document.getElementById("dropContent");
const chooseGallery = document.getElementById("chooseGallery");
const chooseDrive = document.getElementById("chooseDrive");
const chooseDropbox = document.getElementById("chooseDropbox");
const preview = document.getElementById("preview");
const loadingText = document.getElementById("loadingText");
const overlayText = document.getElementById("overlayText");
const downloadBtn = document.getElementById("downloadBtn");
const cancelBtn = document.getElementById("cancelBtn");
const actionButtons = document.getElementById("actionButtons");
const defaultImg = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "image/*";
fileInput.style.display = "none";
document.body.appendChild(fileInput);

dropBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropContent.style.display = dropContent.style.display === "block" ? "none" : "block";
});

window.addEventListener("click", (e) => {
    if (!dropBtn.contains(e.target) && !dropContent.contains(e.target)) {
        dropContent.style.display = "none";
    }
});

chooseGallery.addEventListener("click", () => {
    dropContent.style.display = "none";
    fileInput.click();
});
chooseDrive.addEventListener("click", () => {
    window.open("https://drive.google.com", "_blank");
});
chooseDropbox.addEventListener("click", () => {
    window.open("https://www.dropbox.com", "_blank");
});

//localstorage
// Signup Form
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let name = document.getElementById("signName").value;
    let email = document.getElementById("signEmail").value;
    let pass = document.getElementById("signPass").value;
    let cpass = document.getElementById("signCpass").value;
    if (pass !== cpass) {
        alert("Password not matching!");
        return;
    }
    // Save to localStorage
    let user = {
        name: name,
        email: email,
        password: pass
    };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup Successful!");
    signupForm.reset();
    signupForm.style.display = "none";
    overlay.style.display = "none";
});

// Login Form
LoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;
    let user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === pass) {
        alert("Login Successful! ✅");
        // Redirect profile page ya image editor
        window.location.href = "profile.html";
    } else {
        alert("Invalid Credentials! ❌");
    }
});

fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        loadingText.style.display = "block";
        overlayText.style.display = "block";
        preview.style.opacity = "0.5";

        const reader = new FileReader();
        reader.onload = function(event) {
            setTimeout(() => {
                preview.src = event.target.result;
                preview.style.opacity = "1";
                loadingText.style.display = "none";
                overlayText.style.display = "none";
                actionButtons.style.display = "flex";
            }, 2000);
        };
        reader.readAsDataURL(file);
    }
});

// Download with filter (50kb compression)
downloadBtn.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = preview.naturalWidth;
    canvas.height = preview.naturalHeight;
    ctx.filter = "contrast(120%) saturate(120%) brightness(110%)";
    ctx.drawImage(preview, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "downloaded-image.jpg";
        link.click();
    }, "image/jpeg", 0.6);
});

cancelBtn.addEventListener("click", () => {
    preview.src = defaultImg;
    actionButtons.style.display = "none";
});

//change background-color options
const main = document.querySelector("main");
const bg1 = document.getElementById("bg1");
const bg2 = document.getElementById("bg2");
const bg3 = document.getElementById("bg3");
const bgColorPicker = document.getElementById("bgColorPicker");

bg1.addEventListener("click", () => {
    main.style.background = "linear-gradient(to left, #f10121, #ff00f7)";
});

bg2.addEventListener("click", () => {
    main.style.background = "linear-gradient(to right, #00f260, #0575e6)";
});

bg3.addEventListener("click", () => {
    main.style.background = "linear-gradient(45deg, #ff9966, #ff5e62)";
});

// Custom color picker
bgColorPicker.addEventListener("input", (e) => {
    main.style.background = e.target.value;
});


// Services with real page URLs
const services = [{
    name: "Web Development",
    url: "web-development.html"
}, {
    name: "Mobile App Development",
    url: "mobile-app.html"
}, {
    name: "UI/UX Design",
    url: "ui-ux.html"
}, {
    name: "Contact Support",
    url: "contact-support.html"
}];

const menu = document.getElementById("servicesMenu");

// Add services dynamically
services.forEach(service => {
    const link = document.createElement("a");
    link.href = service.url; // real page
    link.textContent = service.name;
    menu.appendChild(link);
});

// Dropdown toggle
document.getElementById("servicesBtn").addEventListener("click", function(e) {
    e.preventDefault();
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

// Click outside to close
window.addEventListener("click", function(e) {
    if (!e.target.matches('#servicesBtn')) {
        menu.style.display = "none";
    }
});


// Document dropdown with real pages
const documents = [{
    name: "Doc 1",
    url: "doc1.html"
}, {
    name: "Doc 2",
    url: "doc2.html"
}];

const docMenu = document.getElementById("documentMenu");
// Dynamically add documents
documents.forEach(doc => {
    const link = document.createElement("a");
    link.href = doc.url; // real page
    link.textContent = doc.name;
    docMenu.appendChild(link);
});

// Dropdown toggle
document.getElementById("documentBtn").addEventListener("click", function(e) {
    e.preventDefault();
    docMenu.style.display = docMenu.style.display === "block" ? "none" : "block";
});

// Click outside to close
window.addEventListener("click", function(e) {
    if (!e.target.matches('#documentBtn')) {
        docMenu.style.display = "none";
    }
});


// PAGE3
gsap.registerPlugin(ScrollTrigger);
// ✅ Profile section entry animation
gsap.timeline()
  .to(".profile img", {scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)"})
  .to(".profile h1", {y: 0, opacity: 1, duration: 0.8}, "-=0.5")
  .to(".profile p", {y: 0, opacity: 1, duration: 0.8}, "-=0.4");

// ✅ Floating effect for profile image
gsap.to(".profile img", {
  y: -20,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut",
  duration: 2
});

// ✅ Profile background zoom-out on scroll
gsap.to(".profile", {
  scale: 0.95,
  opacity: 0.7,
  scrollTrigger: {
    trigger: ".profile",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// ✅ Text blocks scroll animation
gsap.utils.toArray(".text-block").forEach((block) => {
  gsap.fromTo(block,
    {opacity: 0, y: 50},
    {
      opacity: 1, y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: block,
        start: "top 80%",
        end: "top 40%",
        scrub: true,
      }
    }
  );

  gsap.to(block, {
    opacity: 0,
    scrollTrigger: {
      trigger: block,
      start: "top 40%",
      end: "top 10%",
      scrub: true,
    }
  });
});

// ✅ Form submission
const form = document.getElementById("problemForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  successMsg.style.display = "block";
  gsap.fromTo(successMsg, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 0.6});

  // clear form
  form.reset();
});
