import express from "express"
import AWS from "aws-sdk"

const router = express.Router();

router.post("/authenticate", async (req, res) => {

    const signUpUrl = "https://cognito-idp.us-east-2.amazonaws.com/6i4Ax5iqu";

    const username = req.body.username;
    const password = req.body.password;

    req.session.user = username;

    console.log(req.session, req.session.id);
    const signInHeaders = {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
    }

    const signInBody = {
        "AuthFlow": "USER_PASSWORD_AUTH",
        "ClientId": "6946r7ud6upca38ftmak3649rl",
        "AuthParameters": {
            "USERNAME": `${username}`,
            "PASSWORD": `${password}`,
            "SECRET_HASH": "srIihqeBiw6QfIiYTptn1PfzbcdYR55ZM9hkL2c4geY="
        }
    }

    const result = await fetch(signUpUrl, {
        method: "POST",
        headers: signInHeaders,
        body: JSON.stringify(signInBody),
    }).then(res => {
        return res.json()
    }).then(( data => {
        console.log(data);
        console.log(!data.AuthenticationResult)
        if(!data.AuthenticationResult) {
            console.log("hey")
            res.send(401)
        } else {
            res.status(200).send({token: data.AuthenticationResult['IdToken'] })
        }
        return data;
    }));

    console.log(result)

})

router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Error destroying session:', err);
        return res.status(500).send('Error logging out');
      }
      return res.redirect('/login');
    });
});

export default router;