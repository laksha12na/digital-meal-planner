const User = require("../models/User");
const bcrypt = require("bcryptjs");
const sendLoginEmail = require("../utils/email");
const sendWelcomeEmail = require("../utils/welcomeEmail");
const jwt = require("jsonwebtoken");


// ==========================================
// REGISTER USER
// ==========================================

const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;


        // Check required fields
        if (!name || !email || !password) {

            return res.status(400).json({
                message:
                    "Please provide name, email and password"
            });

        }


        // Check if email already exists
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });


        if (existingUser) {

            return res.status(400).json({
                message: "User already exists"
            });

        }


        // Hash password
        const hashedPassword =
            await bcrypt.hash(password, 10);


        // Create new user
        const user = new User({

            name: name.trim(),

            email: email.toLowerCase().trim(),

            password: hashedPassword

        });


        // Save user to MongoDB
        const savedUser =
            await user.save();


        // Send welcome email
        try {

            await sendWelcomeEmail(
                savedUser.email,
                savedUser.name
            );

            console.log(
                "Welcome email sent successfully"
            );

        } catch (emailError) {

            console.error(
                "Welcome email sending failed:",
                emailError.message
            );

        }


        // Registration response
        res.status(201).json({

            message:
                "User registered successfully",

            user: {

                id: savedUser._id,

                name: savedUser.name,

                email: savedUser.email

            }

        });


    } catch (error) {

        console.error(
            "Registration Error:",
            error
        );


        res.status(500).json({

            message:
                "Error registering user",

            error:
                error.message

        });

    }

};


// ==========================================
// LOGIN USER
// ==========================================

const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;


        // Check required fields
        if (!email || !password) {

            return res.status(400).json({

                message:
                    "Please provide email and password"

            });

        }


        // Find user
        const user = await User.findOne({

            email:
                email.toLowerCase().trim()

        });


        // User not found
        if (!user) {

            return res.status(401).json({

                message:
                    "Invalid email or password"

            });

        }


        // Compare password
        const isPasswordCorrect =
            await bcrypt.compare(
                password,
                user.password
            );


        // Wrong password
        if (!isPasswordCorrect) {

            return res.status(401).json({

                message:
                    "Invalid email or password"

            });

        }


        // ======================================
        // SEND LOGIN EMAIL
        // ======================================

        try {

            await sendLoginEmail(
                user.email,
                user.name
            );

            console.log(
                "Login email sent successfully"
            );

        } catch (emailError) {

            console.error(
                "Login email sending failed:",
                emailError.message
            );

        }


        // ======================================
        // CREATE JWT TOKEN
        // ======================================

        const token = jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );


        // ======================================
        // LOGIN RESPONSE
        // ======================================

        res.status(200).json({

            message:
                "Login successful",

            token: token,

            user: {

                id:
                    user._id,

                name:
                    user.name,

                email:
                    user.email

            }

        });


    } catch (error) {

        console.error(
            "Login Error:",
            error
        );


        res.status(500).json({

            message:
                "Error logging in",

            error:
                error.message

        });

    }

};


// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {

    registerUser,

    loginUser

};