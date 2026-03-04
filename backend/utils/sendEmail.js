const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "smkruthika10@gmail.com",
        pass: "yrwuraqlecfotdmu"
      }
    });

    await transporter.sendMail({
      from: '"Invigilation System" <yourgmail@gmail.com>',
      to,
      subject,
      text
    });

    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email error:", error);
  }
};

module.exports = sendEmail;
