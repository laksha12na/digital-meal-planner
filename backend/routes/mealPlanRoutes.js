const express = require("express");

const {
    createMealPlan,
    getMealPlans,
    getMealPlanById,
    updateMealPlan,
    deleteMealPlan
} = require("../controllers/mealPlanController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Create meal plan
router.post("/", protect, createMealPlan);


// Get all meal plans
router.get("/", protect, getMealPlans);


// Get one meal plan
router.get("/:id", protect, getMealPlanById);


// Update meal plan
router.put("/:id", protect, updateMealPlan);


// Delete meal plan
router.delete("/:id", protect, deleteMealPlan);


module.exports = router;