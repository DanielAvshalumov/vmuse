import express from "express";
import AWS from 'aws-sdk';
import sharp from "sharp"

const router = express.Router();


router.get("/album", (req, res) => {

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });
    const S3 = new AWS.S3();
    const ddb = new AWS.DynamoDB();
    let userName;
    const params = {
        TableName: 'User',
        Key: {
            'user_id': {'N':'0'}
        }
    }
    let result = ddb.getItem(params, (err, data) => {
        if(err) {
            console.log(err, err.stack);
            return -1;
        } else {
            userName = data.Item.userName;
            return userName;
        }
    });
    let signedUrlList = [];
    setTimeout(() => {
        userName = userName.S.toLowerCase();
        S3.listObjects( { Bucket: 'vmagbucket' } )
        .promise()
        .then(data => {
            let keyList = data.Contents.map(item => item.Key);
            keyList.forEach(key => {
                if(key.includes(`${userName}/`)){
                    let signedUrl = S3.getSignedUrl('getObject', {
                        Bucket: 'vmagbucket',
                        Key: `${key}`,
                        Expires: 100
                    })
                    signedUrlList.push(signedUrl);
                }
            })
            res.send({
                "status_code" : 200,
                "response_data" : signedUrlList
            })
        })
    },500);
    

    
    
    
})

router.post("/upload/gen", (req, res) => {

    const S3 = new AWS.S3({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAcceskey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    console.log('hey')

    let image = req.body.image_data;
    let buff = Buffer.from(image,'base64');
    console.log(buff);

    
    const params = {
        Bucket: 'vmagbucket',
        Key : 'danila/new_image2',
        Body : buff,
    }

    S3.upload(params, (err, data) => {
        if(err) {
            console.log(err.message);
            throw err;
        }

        res.send({
            "status_code" : 200,
            "response_data" : data
        });
    })


})

router.post("/upload", (req, res) => {
    
    const S3 = new AWS.S3();

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const MAX_FILE_SIZE = 100000000000


    // Checks for image size, and throws if its passes certain threshold
    let img = req.files.image;
    console.log(req.files.image.data);
    

    if(img.size > MAX_FILE_SIZE) {
        console.log("File size too large");
        res.send({
            "status code": 413,
            "response_data" : "File size too large"
        });
    } else {

        
        const data = Buffer.from(req.files.image.data,'binary')
        sharp(data)
            .resize(512,512)
            .toFormat('png')
            .toBuffer()
            .then((output) => {
                const params = {
                    Bucket: 'vmagbucket',
                    Key: `danila/${req.files.image.name}`,
                    Body: output
                }
        
                S3.upload(params, (err, data) => {
                    if(err) {
                        console.log(err.message);
                        throw err;
                    }
        
                    res.send({
                        "status_code" : 200,
                        "response_data" : data
                    });
                })
            })

        console.log(data.BYTES_PER_ELEMENT);
        console.log(img);

        
    }

    
})


router.post("/generate", async (req, res) => {
    console.log("looking for token",req.body.data.jwt)
    const url = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync";
    const jwt_token = req.body.data.jwt;
    const body = {
        "input":{
        "prompt": "beautiful women, kneeling down on her knees, looking up",
        "negative_prompt": "",
        "enable_hr": false,
        "denoising_strength": 0,
        "firstphase_width": 0,
        "firstphase_height": 0,
        "hr_scale": 2,
        "hr_upscaler": "",
        "hr_second_pass_steps": 0,
        "hr_resize_x": 0,
        "hr_resize_y": 0,
        "hr_sampler_name": "",
        "hr_prompt": "",
        "hr_negative_prompt": "",
        "styles": [""],
        "seed": -1,
        "subseed": -1,
        "subseed_strength": 0,
        "seed_resize_from_h": -1,
        "seed_resize_from_w": -1,
        "sampler_name": "Euler",
        "batch_size": 1,
        "n_iter": 1,
        "steps": 30,
        "cfg_scale": 7,
        "width": 512,
        "height": 512,
        "restore_faces": false,
        "tiling": false,
        "do_not_save_samples": false,
        "do_not_save_grid": false,
        "eta": 0,
        "s_min_uncond": 0,
        "s_churn": 0,
        "s_tmax": 0,
        "s_tmin": 0,
        "s_noise": 1,
        "override_settings": {},
        "override_settings_restore_afterwards": false,
        "script_args": [],
        "sampler_index": "Euler",
        "script_name": "",
        "send_images": true,
        "save_images": false,
        "alwayson_scripts": {}
      }};
    const headers = {
        "accept": "application/json",
        "Auth": `Bearer ${jwt_token}`,
        "authorization": "FRI8LAHCQEV42PYYBIRTZR0BSMRMV6GQ0OLXOPWN",
        "content-type": "application/json"
    }
    const result = await fetch(url,{
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body)
    }).then(res => res.json())
    .then(data => {
        console.log(data)
        console.log("jwt",jwt_token)
        res.send({"status":"200","data":data.output.images});
    }).catch(err => {
        console.log(err);
    })
    console.log(result);
})

router.post("/auth", async (req, res) => {

    const signUpUrl = "https://cognito-idp.us-east-2.amazonaws.com/6i4Ax5iqu";

    const username = req.body.username;
    const password = req.body.password;


    console.log(username,password);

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
        console.log(!data.AuthenticationResult)
        if(typeof (data.AuthenticationResult) === 'undefined') {
            res.status(401);
        } else {
            res.status(200).send({token: data.AuthenticationResult['IdToken'] })
        }
        return data;
    }));

    console.log(result)

})



export default router;