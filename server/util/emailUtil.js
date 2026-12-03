import nodemailer from "nodemailer";

export async function sendSignupEmail(email) {
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    const info = await transporter.sendMail({
        from: '"DeBreathe" <no-reply@debreathe.dk>',
        to: email,
        subject: "Welcome to DeBreathe",
        text: "Your account has been created.",
    });

    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}
