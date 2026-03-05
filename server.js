import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './router/router.js';
import passport from 'passport';
import { Session } from 'express-session';
import { Strategy } from 'passport-local';
import bcrypt from 'bcrypt';
import GoogleStrategy from 'passport-google-oauth2';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(express.json());
app.use(cors());

app.use(router);

app.listen(port, () => {

    console.log(`Server is running on port ${port}`);

});