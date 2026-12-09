const API_URL = "http://localhost:5000/api/recipes";

const recipeDetails = document.getElementById("recipeDetails");

const params = new URLSearchParams(window.location.search);

const recipeId = params.get("id");

const token = localStorage.getItem("recipeNestToken");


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


        const imageUrl = recipe.image ||
            "https://via.placeholder.com/800x500?text=Recipe";


        recipeDetails.innerHTML = `

            <img
                src="${imageUrl}"
                alt="${recipe.title}"
                class="recipe-image"
            >

            <span class="category">
                ${recipe.category}
            </span>

            <h1>${recipe.title}</h1>

            <p>${recipe.description}</p>

            <h2>🥕 Ingredients</h2>

            <p>
                ${recipe.ingredients.join(", ")}
            </p>

            <h2>👩‍🍳 Instructions</h2>

            <p>
                ${recipe.instructions}
            </p>

            <p>
                <strong>⏱ Cooking Time:</strong>
                ${recipe.cookingTime} minutes
            </p>

            <p>
                <strong>🍽 Servings:</strong>
                ${recipe.servings}
            </p>

            <br>

            <a href="recipes.html" class="btn">
                ← Back to Recipes
            </a>

        `;

    } catch (error) {

        console.error(error);

        recipeDetails.innerHTML = `

            <h2>Recipe not found</h2>

            <p>
                ${error.message}
            </p>

            <a href="recipes.html" class="btn">
                ← Back to Recipes
            </a>

        `;

    }

}


loadRecipe();