import express from 'express';
import session from 'express-session';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import S3Routes from "./routes/s3.routes.js";
import CognitoRoutes from "./routes/cognito.routes.js"
import cors from "cors";
import connect from 'connect-dynamodb';
import {} from 'dotenv/config.js'

const app = express();

app.use(session({
    secret: '343ji43j4n3jn4jk3n',
    resave: false,
    saveUninitialized: true,
}))
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['POST', 'PUT', 'GET', 'OPTIONS', 'HEAD', 'DELETE'],
    credentials: true
}));
app.use(cookieParser());
app.use(fileUpload());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use('/cognito',CognitoRoutes);
app.use('/s3',S3Routes);



app.listen(1337, () => {
    console.log("Server listening on port 1337")
})

