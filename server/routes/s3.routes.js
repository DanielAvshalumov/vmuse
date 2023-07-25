import express from "express";
import AWS from 'aws-sdk';
import sharp from"sharp"

const router = express.Router();


router.get("/album", (req, res) => {

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });
    const S3 = new AWS.S3();

    let signedUrlList = [];

    S3.listObjects( { Bucket: 'vmagbucket' } )
        .promise()
        .then(data => {
            let keyList = data.Contents.map(item => item.Key);
            keyList.forEach(key => {
                let signedUrl = S3.getSignedUrl('getObject', {
                    Bucket: 'vmagbucket',
                    Key: key,
                    Expires: 100
                })
                signedUrlList.push(signedUrl);
            })
            res.send({
                "status_code" : 200,
                "response_data" : signedUrlList
            })
        })
    
    
})

router.post("/upload",(req, res) => {
    
    const S3 = new AWS.S3();
    console.log(process.env.AWS_S3_ACCESS_KEY);

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });

    // let updatedFile = sharp.resize({width:512, height:512}).toFormat("png").toBuffer().then((outputBuffer) => console.log(outputBuffer));

    const data = Buffer.from(req.files.image.data,'binary')

    const params = {
        Bucket: 'vmagbucket',
        Key: req.files.image.name,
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
})

export default router;