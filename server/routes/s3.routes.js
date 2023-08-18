import express from "express";
import AWS from 'aws-sdk';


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
            console.log(data);
            userName = data.Item.userName;
            console.log("userName:",userName);
            return userName;
        }
    });
    let signedUrlList = [];
    setTimeout(() => {
        userName = userName.S.toLowerCase();
        console.log('user data:', userName);
        console.log('res:', result);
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

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAcceskey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const S3 = new AWS.S3();

    console.log('hey')

    // let image = req.body.image_data;
    // let binaryImage = Buffer.from(image,'base64')
    // const params = {
    //     Bucket: 'vmagbucket',
    //     Key : 'daniel/nsfw_image',
    //     Body : binaryImage,
    //     ContentType: 'image/png'
    // }

    // S3.upload(params, (err, data) => {
    //     if(err) {
    //         console.log(err.message);
    //         throw err;
    //     }

    //     res.send({
    //         "status_code" : 200,
    //         "response_data" : data
    //     });
    // })

    // let buf = Buffer.from(hexImage.replace(/^data:image\/\w+;base64,/, ""),'binary');

    // const params = {
    //     Bucket: 'vmagbucket',
    //     Key: `daniel/${test}`,
    //     Body: hexImage
    // }

    // S3.upload(params, (err, data) => {
    //     if(err) {
    //         console.log(err.message);
    //         throw err;
    //     }

    //     res.send({
    //         "status_code" : 200,
    //         "response_data" : data
    //     });
    // })

})

router.post("/upload", (req, res) => {
    
    const S3 = new AWS.S3();
    console.log(process.env.AWS_S3_ACCESS_KEY);

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const MAX_FILE_SIZE = 100000000000


    // TODO: if @{img.size} is too large, then throw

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

        console.log(data.BYTES_PER_ELEMENT);
        console.log(img);

        const params = {
            Bucket: 'vmagbucket',
            Key: `daniel/${req.files.image.name}`,
            Body: data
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
    }

    
})

router.post("/auth", (req, res) => {
    const signUpUrl = "https://cognito-idp.us-east-2.amazonaws.com/6i4Ax5iqu";

    const signInHeaders = {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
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

    let sendRes

    const result = fetch(signUpUrl, {
        method: "POST",
        headers: signInHeaders,
        body: signInBody
    }).then(data => {
        console.log(data);
        res.send({
            "status code" : 200,
            "data": data.json()
        })
    })

    console.log(sendRes);
    console.log(result);
})

router.post("/generate", async (req, res) => {
    const url = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync";
    const jwt_token = "eyJraWQiOiJMZlAwZ3kzNEZ4QWRlXC82RHdjU0JcL3h6MlNVdkpVZzhsWmNteXJCU1kwNFk9IiwiYWxnIjoiUlMyNTYifQ.eyJzdWIiOiIyMTBiNjU3MC0yMGMxLTcwZmEtMjcxYi02ZGQxZWVlMmM3MTMiLCJpc3MiOiJodHRwczpcL1wvY29nbml0by1pZHAudXMtZWFzdC0yLmFtYXpvbmF3cy5jb21cL3VzLWVhc3QtMl82aTRBeDVpcXUiLCJjbGllbnRfaWQiOiI2OTQ2cjd1ZDZ1cGNhMzhmdG1hazM2NDlybCIsIm9yaWdpbl9qdGkiOiJhNTNlOWM1Zi03NDVkLTRlMjAtYjM5NC0zN2FkNDA3MGJmNjEiLCJldmVudF9pZCI6IjNiNjkyMjc4LTJkN2UtNDY1NS1hZGNhLTE0NTRlMThhZGI5YyIsInRva2VuX3VzZSI6ImFjY2VzcyIsInNjb3BlIjoiYXdzLmNvZ25pdG8uc2lnbmluLnVzZXIuYWRtaW4iLCJhdXRoX3RpbWUiOjE2OTIzMjE5MjYsImV4cCI6MTY5MjMyNTUyNSwiaWF0IjoxNjkyMzIxOTI2LCJqdGkiOiJkZGQ0YTJmOS0wNWRhLTQ3MzYtYjczMC00ZmFiNWYxY2ZlMzEiLCJ1c2VybmFtZSI6ImRhbmlsYSJ9.p4TifNErbbvbeiRQciGOrBIYDmovQly32w-J2sbWsNmvo9cb9BtAwPWoXbsiUukfHAKqbLpptNmvy5ZP737vvGWIPYE_O_lPAOPf8-UKxpxt7kx66tklf1Jvr20BvheQPlx1BWehbUUYVJCnjE9IjKWYaHcsuiMCCPWtrV-1Q9NVra76Ch441iuqB5PFxUSP_cDUUVlLmXKdsz649FhYn5F0fCxRjFiS9xvr9vA89N-_nnGv_J8oHszze_ku5swS3kKTvTYXsxzdqiNOdxdKnCJceISX4tu01XE_23UsQT10giySr5__ktgA6Re_hKdfWPUDDUyuutTFw6ch2SyJRA";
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
        "batch_size": 3,
        "n_iter": 1,
        "steps": 50,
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
        res.send({"status":"200","data":data.output.images});
    }).catch(err => {
        console.log(err);
    })
    console.log(result);
})



export default router;