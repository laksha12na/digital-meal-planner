const API_URL = "http://localhost:5000/api/auth/login";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");


loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.message || "Login failed"
            );

        }


        // Save user information
        localStorage.setItem(
            "recipeNestUser",
            JSON.stringify(data.user)
        );


        // Save JWT token
        localStorage.setItem(
            "recipeNestToken",
            data.token
        );


        loginMessage.textContent =
            "Login successful! 🎉";

        loginMessage.style.color = "green";


        setTimeout(() => {

            window.location.href = "index.html";

        }, 1000);


    } catch (error) {

        console.error("Login Error:", error);

        loginMessage.textContent =
            error.message;

        loginMessage.style.color = "red";

    }

});