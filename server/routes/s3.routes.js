import express from "express";
import AWS from 'aws-sdk';
import sharp from "sharp";

const router = express.Router();


router.get("/album", async (req, res) => {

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
    let signedUrlList = [];
    

    
    
    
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



export default router;