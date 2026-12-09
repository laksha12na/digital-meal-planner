const API_URL = "http://localhost:5000/api/auth/register";

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");


registerForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check passwords
    if (password !== confirmPassword) {

        registerMessage.textContent =
            "Passwords do not match.";

        registerMessage.style.color = "red";

        return;
    }


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.message || "Registration failed"
            );

        }


        registerMessage.textContent =
            "Account created successfully! 🎉";

        registerMessage.style.color = "green";


        registerForm.reset();


        setTimeout(() => {

            window.location.href = "login.html";

        }, 1500);


    } catch (error) {

        console.error("Registration Error:", error);

        registerMessage.textContent =
            error.message;

        registerMessage.style.color = "red";

    }

});