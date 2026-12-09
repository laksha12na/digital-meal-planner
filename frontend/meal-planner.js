const MEAL_API = "http://localhost:5000/api/mealplans";
const RECIPE_API = "http://localhost:5000/api/recipes";

const mealForm = document.getElementById("mealForm");
const mealContainer = document.getElementById("mealContainer");
const recipeSelect = document.getElementById("recipe");
const mealMessage = document.getElementById("mealMessage");


// Get JWT token
function getToken() {
    return localStorage.getItem("recipeNestToken");
}


// Common headers
function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    };
}


// Load recipes into dropdown
async function loadRecipes() {

    try {

        const response = await fetch(RECIPE_API, {

            headers: {
                "Authorization":
                    `Bearer ${getToken()}`
            }

        });

        const recipes = await response.json();

        if (!response.ok) {
            throw new Error(
                recipes.message || "Failed to load recipes"
            );
        }

        recipeSelect.innerHTML = `
            <option value="">Select Recipe</option>
        `;

        recipes.forEach(recipe => {

            const option =
                document.createElement("option");

            option.value = recipe._id;
            option.textContent = recipe.title;

            recipeSelect.appendChild(option);

        });

    } catch (error) {

        console.error(
            "Error loading recipes:",
            error
        );

        recipeSelect.innerHTML = `
            <option value="">
                Unable to load recipes
            </option>
        `;
    }
}


// Add meal plan
mealForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const mealData = {

        date:
            document.getElementById("date").value,

        mealType:
            document.getElementById("mealType").value,

        recipe:
            recipeSelect.value,

        notes:
            document.getElementById("notes").value

    };


    try {

        const response = await fetch(
            MEAL_API,
            {
                method: "POST",

                headers:
                    getAuthHeaders(),

                body:
                    JSON.stringify(mealData)
            }
        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                data.error ||
                "Failed to add meal plan"
            );

        }


        mealMessage.textContent =
            "Meal added successfully! 🎉";

        mealMessage.style.color =
            "green";


        mealForm.reset();

        loadMealPlans();


    } catch (error) {

        console.error(
            "Error:",
            error
        );

        mealMessage.textContent =
            error.message ||
            "Failed to add meal plan.";

        mealMessage.style.color =
            "red";

    }

});


// Load meal plans
async function loadMealPlans() {

    try {

        const response =
            await fetch(
                MEAL_API,
                {
                    headers: {
                        "Authorization":
                            `Bearer ${getToken()}`
                    }
                }
            );


        const mealPlans =
            await response.json();


        if (!response.ok) {

            throw new Error(
                mealPlans.message ||
                "Failed to load meal plans"
            );

        }


        mealContainer.innerHTML = "";


        if (mealPlans.length === 0) {

            mealContainer.innerHTML = `
                <p>No meal plans available.</p>
            `;

            return;
        }


        mealPlans.forEach(meal => {

            const card =
                document.createElement("div");

            card.className =
                "meal-card";


            card.innerHTML = `

                <div class="meal-card-content">

                    <span class="meal-type">
                        ${meal.mealType}
                    </span>

                    <h2>
                        ${meal.recipe?.title || "Recipe"}
                    </h2>

                    <p>
                        <strong>📅 Date:</strong>
                        ${meal.date}
                    </p>

                    <p>
                        <strong>📝 Notes:</strong>
                        ${meal.notes || "No notes"}
                    </p>

                    <div class="meal-actions">

                        <button
                            class="edit-meal"
                            onclick="editMeal('${meal._id}')">
                            ✏️ Edit
                        </button>

                        <button
                            class="delete-meal"
                            onclick="deleteMeal('${meal._id}')">
                            🗑️ Delete
                        </button>

                    </div>

                </div>

            `;


            mealContainer.appendChild(card);

        });


    } catch (error) {

        console.error(
            "Error loading meal plans:",
            error
        );

        mealContainer.innerHTML = `
            <p>Unable to load meal plans.</p>
        `;

    }

}


// Delete meal plan
async function deleteMeal(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this meal plan?"
        );


    if (!confirmDelete) {
        return;
    }


    try {

        const response =
            await fetch(
                `${MEAL_API}/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        "Authorization":
                            `Bearer ${getToken()}`
                    }
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to delete meal"
            );

        }


        loadMealPlans();


    } catch (error) {

        console.error(
            "Error deleting meal:",
            error
        );

        alert(
            error.message ||
            "Failed to delete meal plan."
        );

    }

}


// Edit meal plan
async function editMeal(id) {

    const newDate =
        prompt(
            "Enter new date (YYYY-MM-DD):"
        );


    if (!newDate) {
        return;
    }


    const newNotes =
        prompt(
            "Enter new notes:"
        );


    try {

        const response =
            await fetch(
                `${MEAL_API}/${id}`,
                {
                    method: "PUT",

                    headers:
                        getAuthHeaders(),

                    body:
                        JSON.stringify({
                            date: newDate,
                            notes: newNotes
                        })
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to update meal"
            );

        }


        loadMealPlans();


    } catch (error) {

        console.error(
            "Error updating meal:",
            error
        );

        alert(
            error.message ||
            "Failed to update meal plan."
        );

    }

}


// Start
loadRecipes();
loadMealPlans();