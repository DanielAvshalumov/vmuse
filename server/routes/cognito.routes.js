import express from "express"
import AWS from "aws-sdk"

const router = express.Router();

router.post("/generate", (req, res) => {
    const generateUrl = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync";
    const signUpUrl = "https://cognito-idp.us-east-2.amazonaws.com/6i4Ax5iqu";

    const signInHeaders = {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
        'accept' : 'application/json'
    }
    const signInBody = {
        "AuthFlow": "USER_PASSWORD_AUTH",
        "ClientId": "6946r7ud6upca38ftmak3649rl",
        "AuthParameters": {
            "USERNAME": "Danila",
            "PASSWORD": "Mymom@666",
            "SECRET_HASH": "srIihqeBiw6QfIiYTptn1PfzbcdYR55ZM9hkL2c4geY="
        }
    }

    const res = fetch(signUpUrl, {
        method: "POST",
        headers: signInHeaders,
        body: signInBody
    })

    console.log(res.json());
})

export default router;