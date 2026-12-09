const MealPlan = require("../models/MealPlan");
const Recipe = require("../models/Recipe");


// CREATE meal plan
const createMealPlan = async (req, res) => {

    try {

        const { date, mealType, recipe, notes } = req.body;

        // Check that recipe belongs to logged-in user
        const recipeExists = await Recipe.findOne({
            _id: recipe,
            user: req.user
        });

        if (!recipeExists) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        const mealPlan = new MealPlan({

            date,
            mealType,
            recipe,
            notes,
            user: req.user

        });

        const savedMealPlan =
            await mealPlan.save();

        const populatedMealPlan =
            await MealPlan.findById(savedMealPlan._id)
                .populate("recipe");

        res.status(201).json(populatedMealPlan);

    } catch (error) {

        console.error(error);

        res.status(400).json({
            message: "Error creating meal plan",
            error: error.message
        });

    }
};


// GET all meal plans for logged-in user
const getMealPlans = async (req, res) => {

    try {

        const mealPlans =
            await MealPlan.find({
                user: req.user
            }).populate("recipe");

        res.status(200).json(mealPlans);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching meal plans",
            error: error.message
        });

    }
};


// GET one meal plan
const getMealPlanById = async (req, res) => {

    try {

        const mealPlan =
            await MealPlan.findOne({

                _id: req.params.id,
                user: req.user

            }).populate("recipe");


        if (!mealPlan) {

            return res.status(404).json({
                message: "Meal plan not found"
            });

        }


        res.status(200).json(mealPlan);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching meal plan",
            error: error.message
        });

    }
};


// UPDATE meal plan
const updateMealPlan = async (req, res) => {

    try {

        const updatedMealPlan =
            await MealPlan.findOneAndUpdate(

                {
                    _id: req.params.id,
                    user: req.user
                },

                req.body,

                {
                    new: true,
                    runValidators: true
                }

            ).populate("recipe");


        if (!updatedMealPlan) {

            return res.status(404).json({
                message: "Meal plan not found"
            });

        }


        res.status(200).json(updatedMealPlan);

    } catch (error) {

        res.status(400).json({
            message: "Error updating meal plan",
            error: error.message
        });

    }
};


// DELETE meal plan
const deleteMealPlan = async (req, res) => {

    try {

        const deletedMealPlan =
            await MealPlan.findOneAndDelete({

                _id: req.params.id,
                user: req.user

            });


        if (!deletedMealPlan) {

            return res.status(404).json({
                message: "Meal plan not found"
            });

        }


        res.status(200).json({
            message: "Meal plan deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting meal plan",
            error: error.message
        });

    }
};


module.exports = {

    createMealPlan,
    getMealPlans,
    getMealPlanById,
    updateMealPlan,
    deleteMealPlan

};