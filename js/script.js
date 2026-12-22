
// Navbar background on scroll
window.addEventListener("scroll", function () {

    const navbar = document.querySelector("nav");

    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = "#06152d";
        } else {
            navbar.style.background = "#0b1d3a";
        }
    }

});


// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

// WhatsApp Enquiry Function
function sendEnquiry() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    const whatsappNumber = "917004000458";

    const whatsappMessage =
        "New Website Enquiry\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Message: " + message;

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
}