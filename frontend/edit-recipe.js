const API_URL = "http://localhost:5000/api/recipes";

const form = document.getElementById("editRecipeForm");
const message = document.getElementById("editMessage");

const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");

const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");

const token = localStorage.getItem("recipeNestToken");


// Load existing recipe
async function loadRecipe() {

    try {

        const response = await fetch(
            `${API_URL}/${recipeId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const recipe = await response.json();

        if (!response.ok) {
            throw new Error(
                recipe.message || "Recipe not found"
            );
        }

        document.getElementById("title").value =
            recipe.title;

        document.getElementById("description").value =
            recipe.description;

        document.getElementById("ingredients").value =
            recipe.ingredients.join(", ");

        document.getElementById("instructions").value =
            recipe.instructions;

        document.getElementById("cookingTime").value =
            recipe.cookingTime;

        document.getElementById("servings").value =
            recipe.servings;

        document.getElementById("category").value =
            recipe.category;

        document.getElementById("image").value =
            recipe.image || "";

        if (recipe.image) {
            imagePreview.src = recipe.image;
            imagePreview.style.display = "block";
        }

    } catch (error) {

        console.error(error);

        message.textContent =
            error.message || "Unable to load recipe.";

        message.style.color = "red";
    }
}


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


// Update recipe
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const recipeData = {

        title:
            document.getElementById("title").value,

        description:
            document.getElementById("description").value,

        ingredients:
            document.getElementById("ingredients").value
                .split(",")
                .map(item => item.trim())
                .filter(item => item !== ""),

        instructions:
            document.getElementById("instructions").value,

        cookingTime:
            Number(
                document.getElementById("cookingTime").value
            ),

        servings:
            Number(
                document.getElementById("servings").value
            ),

        category:
            document.getElementById("category").value,

        image:
            document.getElementById("image").value
    };


    try {

        const response = await fetch(
            `${API_URL}/${recipeId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify(recipeData)
            }
        );


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                data.error ||
                "Failed to update recipe"
            );

        }


        message.textContent =
            "Recipe updated successfully! 🎉";

        message.style.color = "green";


        setTimeout(() => {

            window.location.href =
                "recipes.html";

        }, 1000);


    } catch (error) {

        console.error(error);

        message.textContent =
            error.message ||
            "Failed to update recipe.";

        message.style.color = "red";

    }

});


loadRecipe();