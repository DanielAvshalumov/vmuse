import express from "express";
import AWS from 'aws-sdk';
import sharp from "sharp";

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

router.post("/upload", (req, res) => {
    
    const S3 = new AWS.S3();
    console.log(process.env.AWS_S3_ACCESS_KEY);

    AWS.config.update({
        accessKeyId: process.env.AWS_S3_ACCESS_KEY,
        secretAccessKey: process.env.AWS_S3_SECRET_KEY,
        region: "us-east-2"
    });
    // TODO: if @{img.size} is too large, then throw
    let img = req.files.image;

    // let compressedImageBuffer = await sharp(img).resize({
    //     width: 512,
    //     height: 512,
    //     fit: 'cover'
    // }).toBuffer();
    

    if(img.size > 100000000000) {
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
    }

    
})

export default router;