import express from "express"
import AWS from "aws-sdk"

const router = express.Router();

router.post("/auth/signup", (req, res) => {

    AWS.config.update({
        accessKeyId: "",
        secretAccessKey: "",
        region: "us-east-2"
    })

})