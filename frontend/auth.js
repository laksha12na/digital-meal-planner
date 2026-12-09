// Get logged-in user
const user = JSON.parse(
    localStorage.getItem("recipeNestUser")
);

// Get JWT token
const token =
    localStorage.getItem("recipeNestToken");


// Check login status
if (!user || !token) {

    localStorage.removeItem("recipeNestUser");
    localStorage.removeItem("recipeNestToken");

    window.location.href = "login.html";

}


// Display username
const userName =
    document.getElementById("userName");

if (userName && user) {

    userName.textContent =
        `Hi, ${user.name} 👋`;

}


// Logout
const logoutBtn =
    document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem(
            "recipeNestUser"
        );

        localStorage.removeItem(
            "recipeNestToken"
        );

        window.location.href =
            "login.html";

    });

}