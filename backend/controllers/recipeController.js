const Recipe = require("../models/Recipe");


// CREATE a new recipe
const createRecipe = async (req, res) => {

    try {

        const recipe = new Recipe({
            ...req.body,
            user: req.user
        });

        const savedRecipe = await recipe.save();

        res.status(201).json(savedRecipe);

    } catch (error) {

        res.status(400).json({
            message: "Error creating recipe",
            error: error.message
        });
    }
};


// GET all recipes for logged-in user
const getRecipes = async (req, res) => {

    try {

        const recipes = await Recipe.find({
            user: req.user
        });

        res.status(200).json(recipes);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching recipes",
            error: error.message
        });
    }
};


// GET one recipe
const getRecipeById = async (req, res) => {

    try {

        const recipe = await Recipe.findOne({
            _id: req.params.id,
            user: req.user
        });

        if (!recipe) {

            return res.status(404).json({
                message: "Recipe not found"
            });

        }

        res.status(200).json(recipe);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching recipe",
            error: error.message
        });
    }
};


// UPDATE recipe
const updateRecipe = async (req, res) => {

    try {

        const updatedRecipe =
            await Recipe.findOneAndUpdate(

                {
                    _id: req.params.id,
                    user: req.user
                },

                req.body,

                {
                    new: true,
                    runValidators: true
                }
            );


        if (!updatedRecipe) {

            return res.status(404).json({
                message: "Recipe not found"
            });

        }

        res.status(200).json(updatedRecipe);

    } catch (error) {

        res.status(400).json({
            message: "Error updating recipe",
            error: error.message
        });
    }
};


// DELETE recipe
const deleteRecipe = async (req, res) => {

    try {

        const deletedRecipe =
            await Recipe.findOneAndDelete({

                _id: req.params.id,
                user: req.user

            });


        if (!deletedRecipe) {

            return res.status(404).json({
                message: "Recipe not found"
            });

        }

        res.status(200).json({
            message: "Recipe deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting recipe",
            error: error.message
        });
    }
};


module.exports = {

    createRecipe,
    getRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe

};