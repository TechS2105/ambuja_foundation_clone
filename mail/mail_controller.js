import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const mailController = nodemailer.createTransport({

    service: "gmail",
    host: "smtp.gmail.com",
    port: 578,
    logger: true,
    debug: true,
    secure: true,
    secureConnection: true,
    auth: {

        user: process.env.Email,
        pass: process.env.Pass

    },
    tls: {

        rejectUnauthorized: true

    }

});

// Verify Mail Server
mailController.verify((error) => {

    if (error) {
        
        console.log(error);

    } else {

        console.log("Ready to send...");

    }

});

export default mailController;