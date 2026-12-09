const nodemailer = require("nodemailer");


// Create Gmail transporter
const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

});


// Send welcome email
const sendWelcomeEmail = async (email, name) => {

    const mailOptions = {

        from: `"RecipeNest" <${process.env.EMAIL_USER}>`,

        to: email,

        subject: "Welcome to RecipeNest! 🍴",

        text: `Hi ${name},

Welcome to RecipeNest! 🎉

Your account has been successfully created.

You can now use RecipeNest to:

🍴 Discover delicious recipes
👩‍🍳 Add and share your own recipes
📅 Plan your meals
🔎 Search and explore recipes
📝 Edit and manage your recipes

We're happy to have you with us!

Happy cooking! ❤️

Best regards,
RecipeNest Team
Digital Recipe Sharing & Meal Planner`,

        html: `
            <div style="
                font-family: Arial, sans-serif;
                max-width: 600px;
                margin: auto;
                padding: 30px;
                background-color: #fffaf5;
                color: #2d241f;
                border-radius: 15px;
            ">

                <h1 style="
                    color: #d86b35;
                    text-align: center;
                ">
                    🍴 Welcome to RecipeNest!
                </h1>

                <h2>
                    Hi ${name}! 👋
                </h2>

                <p>
                    Your RecipeNest account has been
                    successfully created. 🎉
                </p>

                <p>
                    You can now use RecipeNest to:
                </p>

                <ul>
                    <li>🍴 Discover delicious recipes</li>
                    <li>👩‍🍳 Add and share your own recipes</li>
                    <li>📅 Plan your meals</li>
                    <li>🔎 Search and explore recipes</li>
                    <li>📝 Edit and manage your recipes</li>
                </ul>

                <p>
                    We're happy to have you with us!
                </p>

                <p style="
                    font-size: 18px;
                    font-weight: bold;
                    text-align: center;
                    color: #d86b35;
                ">
                    Happy cooking! ❤️
                </p>

                <hr>

                <p style="
                    text-align: center;
                    color: #777;
                    font-size: 13px;
                ">
                    RecipeNest<br>
                    Digital Recipe Sharing & Meal Planner
                </p>

            </div>
        `

    };

console.log("Sending welcome email to:", email);
    await transporter.sendMail(mailOptions);

};


// Export function
module.exports = sendWelcomeEmail;