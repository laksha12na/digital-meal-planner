const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


const sendLoginEmail = async (email, name) => {

    const mailOptions = {
        from: process.env.EMAIL_USER,

        to: email,

        subject: "RecipeNest Login Successful 🍴",

        text: `Hi ${name},

You have successfully logged in to your RecipeNest account.

If this was not you, please secure your account.

Thank you for using RecipeNest!
`
    };
console.log("Sending login email to:", email);
    await transporter.sendMail(mailOptions);
};


module.exports = sendLoginEmail;