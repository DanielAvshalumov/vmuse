import express from "express";
import AWS from 'aws-sdk';
import sharp from "sharp";
import { v4 as uuidv4 } from 'uuid'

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
                if(key.includes(`${userName}/`) && key !== `${userName}/` && !key.includes("train")){
                    console.log(key)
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
});

router.delete('/delete-image/:image', (req, res) => {

    const S3 = new AWS.S3({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const Key = req.params.image;
    console.log(Key);

    const params = {
        Bucket: 'vmagbucket',
        Key: Key
    };

    S3.deleteObject(params, (err, data) => {
        if(err) {
            console.error('Error deleting image:', err);
            res.status(500).json({ error: 'Error deleting image' });
        } else {
            console.log(`Image ${Key} has been deleted`);
            res.status(200).json({ message: 'Image Deleted, good job'});
        }
    })
})

router.post("/upload/gen", (req, res) => {

    const S3 = new AWS.S3({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAcceskey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const uuid = uuidv4();

    let image = req.body.image_data;
    let buff = Buffer.from(image,'base64');
    console.log(buff);

    
    const params = {
        Bucket: 'vmagbucket',
        Key : `danila/${uuid}`,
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

router.post("/upload/train", async (req, res) => {
    
    const S3 = new AWS.S3();

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    const MAX_FILE_SIZE = 100000000000
    let user = req.session.user

    // Checks for image size, and throws if its passes certain threshold
    let img = req.files.image;
    console.log(req.files.image.data);
    console.log(req.session, req.session.id);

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
                    Key: `${user.toLowerCase()}/train/${req.files.image.name}.png`,
                    Body: output,
                    ContentType: 'image/png'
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
    console.log("session data:", req.session.user, req.session.id)
    const url = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync";
    const jwt_token = req.body.data.jwt;
    const data = req.body.data.body;
    
    const headers = {
        "accept": "application/json",
        "Auth": `Bearer ${jwt_token}`,
        "authorization": "FRI8LAHCQEV42PYYBIRTZR0BSMRMV6GQ0OLXOPWN",
        "content-type": "application/json"
    }
    const result = await fetch(url,{
        method: 'POST',
        headers: headers,
        body: JSON.stringify(data)
    }).then(res => res.json())
    .then(data => {
        console.log("data",data)
        console.log("jwt",jwt_token)
        const length = Object.keys(data).length;
        console.log("condition" , length === 1)
        if(length === 1) {
            console.log('reached condition')
            res.status(503).send("error generating");
        } else {
            res.send({"status":"200","data":data.output.images});
        }
    }).catch(err => {
        console.log(err);
    })
    console.log('fetch failed');
})


export default router;