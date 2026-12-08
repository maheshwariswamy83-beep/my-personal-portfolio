console.log("Welcome to Mahii's Portfolio!");

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formStatus = document.getElementById("formStatus");

        formStatus.textContent = "Sending...";

        try {
            const response = await fetch("https://my-personal-portfolio-1-0lac.onrender.com/contact",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            formStatus.textContent = result.message;
            contactForm.reset();

        } catch (error) {
            console.error("Error:", error);
            formStatus.textContent =
                "Unable to send message. Please try again.";
        }
    });
}