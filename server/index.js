import express from 'express';
import session from 'express-session';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import routes from "./routes/s3.routes.js";
import cors from "cors";
import {} from 'dotenv/config.js'

const app = express();

app.use(cors());
app.use(session({
    'secret': '343ji43j4n3jn4jk3n',
    resave: false,
    saveUninitialized: true
}))
app.use(cookieParser());
app.use(fileUpload());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use("/", routes);



app.listen(1337, () => {
    console.log("Server listening on port 1337")
})

