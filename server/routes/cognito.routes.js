import express from "express"
import AWS from "aws-sdk"

const router = express.Router();

const cognitoURL = "https://cognito-idp.us-east-2.amazonaws.com/6i4Ax5iqu"

router.post("/confirmation", (req, res) => {
    
    const confirmationCode = req.body.confirmationCode;

    const headers = {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.ConfirmSignUp'
    }

    const body = {
        "ClientId":"6946r7ud6upca38ftmak3649rl",
        "ConfirmationCode":"259364",
        "Username":"Danila",
        "SecretHash": "srIihqeBiw6QfIiYTptn1PfzbcdYR55ZM9hkL2c4geY="
    }

    const result = fetch(cognitoURL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body)
    }).then(res => {
        return res.json()
    }).then(data => {
        // TODO
        console.log(data);
    })

})

router.post("/authorize", (req, res) => {

    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const email = req.body.email;
    const birthdate = req.body.birthdate;
    const phoneNumber = req.body.phoneNumber;

    const signInHeaders = {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.SignUp',
    }

    const signUpBody = {
        "ClientId": "6946r7ud6upca38ftmak3649rl",
        "Username": `${req.body.username}`,
        "Password": `${req.body.password}`,
        "SecretHash": "srIihqeBiw6QfIiYTptn1PfzbcdYR55ZM9hkL2c4geY=",
        "UserAttributes" : [
            {
                "Name": "given_name",
                "Value": `${firstName}`
            },
            {
                "Name": "family_name",
                "Value": `${lastName}`
            },
            {
                "Name": "email",
                "Value": `${email}`
            },
            {
                "Name": "birthdate",
                "Value": `${birthdate}`
            },
            {
                "Name": "phone_number",
                "Value": `${phoneNumber}`
            }
        ]
    }

    const result = fetch(cognitoURL, {
        method: "POST",
        headers: signInHeaders,
        body: JSON.stringify(signUpBody),
    }).then(res => {
        return res.json();
    }).then(data => {
        console.log(data);
        
    })


})

router.post("/authenticate", async (req, res) => {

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

    const result = await fetch(cognitoURL, {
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

router.post('/delete', (req, res) => {
    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    })

    const cognito = new AWS.CognitoIdentityServiceProvider();

    const params = {
        "UserPoolId" : "us-east-2_6i4Ax5iqu",
        "Username" : "Danila"
    }

    cognito.adminDeleteUser(params, (err, data) => {
        if(err) {
            console.log('error', err);
        } else {
            console.log('success', data);
        }
    })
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