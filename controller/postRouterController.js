import mailController from '../mail/mail_controller.js';
import dotenv from 'dotenv';

dotenv.config();

const postFooterNewsletterForm = (req, res) => {

    const { email } = req.body;

    const mail = {

        from: `${email}`,
        to: process.env.Email,
        subject: `Mail has been sent from Ambuja Foundation footer newsletter.`,
        html: `
        
            <p><span>Email:</span> ${email}</p>

        `

    }

    // Send Mail
    mailController.sendMail(mail, (error) => {

        if (error) {
            
            res.status(400).json({ message: error });

        } else {

            res.json({

                status: 200,
                message: "Mail has been send successfully"

            });

        }

    });

    // Redirect Page 
    res.redirect('/');

}


export default {
    
    postFooterNewsletterForm

}