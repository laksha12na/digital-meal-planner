const API_URL = "http://localhost:5000/api/recipes";

const recipeContainer = document.getElementById("recipeContainer");
const searchInput = document.getElementById("searchInput");

let allRecipes = [];


// Get JWT token
function getToken() {
    return localStorage.getItem("recipeNestToken");
}


// Display recipes
function displayRecipes(recipes) {

    recipeContainer.innerHTML = "";

    if (recipes.length === 0) {

        recipeContainer.innerHTML = `
            <p>No recipes found.</p>
        `;

        return;
    }

    recipes.forEach(recipe => {

        const card = document.createElement("div");

        card.className = "recipe-card";

        const imageUrl = recipe.image ||
            "https://via.placeholder.com/600x400?text=Recipe";

        card.innerHTML = `

            <img
                src="${imageUrl}"
                alt="${recipe.title}"
                class="recipe-image"
                onerror="this.src='https://via.placeholder.com/600x400?text=Recipe';"
            >

            <span class="category">
                ${recipe.category}
            </span>

            <h2>
                <a
                    href="recipe-details.html?id=${recipe._id}"
                    class="recipe-title-link">
                    ${recipe.title}
                </a>
            </h2>

            <p>${recipe.description}</p>

            <p>
                <strong>⏱ Cooking Time:</strong>
                ${recipe.cookingTime} minutes
            </p>

            <p>
                <strong>🍽 Servings:</strong>
                ${recipe.servings}
            </p>

            <div class="recipe-actions">

                <button
                    class="edit-recipe"
                    onclick="editRecipe('${recipe._id}')">
                    ✏️ Edit
                </button>

                <button
                    class="delete-recipe"
                    onclick="deleteRecipe('${recipe._id}')">
                    🗑️ Delete
                </button>

            </div>

        `;

        recipeContainer.appendChild(card);

    });
}


// Load all recipes
async function loadRecipes() {

    try {

        const response = await fetch(API_URL, {

            headers: {
                "Authorization":
                    `Bearer ${getToken()}`
            }

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load recipes"
            );
        }

        allRecipes = data;

        displayRecipes(allRecipes);

    } catch (error) {

        console.error("Error loading recipes:", error);

        recipeContainer.innerHTML = `
            <p>Unable to load recipes.</p>
        `;
    }
}


// Search recipes
searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredRecipes =
        allRecipes.filter(recipe =>
            recipe.title
                .toLowerCase()
                .includes(searchText) ||

            recipe.category
                .toLowerCase()
                .includes(searchText)
        );

    displayRecipes(filteredRecipes);

});


// Delete recipe
async function deleteRecipe(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization":
                        `Bearer ${getToken()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to delete recipe"
            );
        }

        loadRecipes();

    } catch (error) {

        console.error(
            "Error deleting recipe:",
            error
        );

        alert("Failed to delete recipe.");
    }
}


// Edit recipe
function editRecipe(id) {

    window.location.href =
        `edit-recipe.html?id=${id}`;

}


// Start
loadRecipes();