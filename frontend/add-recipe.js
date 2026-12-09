const API_URL = "http://localhost:5000/api/recipes";

const recipeForm = document.getElementById("recipeForm");
const message = document.getElementById("message");

const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");


// Live image preview
imageInput.addEventListener("input", () => {

    const imageUrl = imageInput.value.trim();

    if (imageUrl) {
        imagePreview.src = imageUrl;
        imagePreview.style.display = "block";
    } else {
        imagePreview.style.display = "none";
    }

});


// Add recipe
recipeForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const token = localStorage.getItem("recipeNestToken");

    console.log("JWT Token:", token);

    if (!token) {
        message.textContent = "Please login again.";
        message.style.color = "red";
        return;
    }

    const ingredientsText =
        document.getElementById("ingredients").value;

    const recipeData = {

        title: document.getElementById("title").value,

        description: document.getElementById("description").value,

        ingredients:
            ingredientsText
                .split(",")
                .map(item => item.trim())
                .filter(item => item !== ""),

        instructions:
            document.getElementById("instructions").value,

        cookingTime:
            Number(document.getElementById("cookingTime").value),

        servings:
            Number(document.getElementById("servings").value),

        category:
            document.getElementById("category").value,

        image:
            document.getElementById("image").value
    };


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization": `Bearer ${token}`

            },

            body: JSON.stringify(recipeData)

        });


        const data = await response.json();

        console.log("Server response:", data);


        if (!response.ok) {

            throw new Error(
                data.message ||
                data.error ||
                "Failed to add recipe"
            );

        }


        message.textContent =
            "Recipe added successfully! 🎉";

        message.style.color = "green";

        recipeForm.reset();

        imagePreview.style.display = "none";


    } catch (error) {

        console.error("Error:", error);

        message.textContent =
            error.message;

        message.style.color = "red";

    }

});