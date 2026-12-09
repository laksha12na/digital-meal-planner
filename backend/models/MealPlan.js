const mongoose = require("mongoose");

const mealPlanSchema = new mongoose.Schema(
    {
        date: {
            type: String,
            required: true
        },

        mealType: {
            type: String,
            required: true
        },

        recipe: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Recipe",
            required: true
        },

        notes: {
            type: String
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },

    {
        timestamps: true
    }
);

const MealPlan = mongoose.model(
    "MealPlan",
    mealPlanSchema
);

module.exports = MealPlan;