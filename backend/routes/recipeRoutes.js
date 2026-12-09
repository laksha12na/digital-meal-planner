const express = require("express");

const {
    createRecipe,
    getRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe
} = require("../controllers/recipeController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Create recipe
router.post("/", protect, createRecipe);


// Get all recipes
router.get("/", protect, getRecipes);


// Get one recipe
router.get("/:id", protect, getRecipeById);


// Update recipe
router.put("/:id", protect, updateRecipe);


// Delete recipe
router.delete("/:id", protect, deleteRecipe);


module.exports = router;