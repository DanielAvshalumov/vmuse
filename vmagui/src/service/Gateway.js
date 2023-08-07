import axios from "axios"

const base = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com";

class Gateway {
    generateImage(body) {
        console.log("Authorization: ",process.env.BEARER)
        return axios.post(`https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync`, body,
        {headers:{'Content-Type':'application/json', 'Authorization': 'Bearer FRI8LAHCQEV42PYYBIRTZR0BSMRMV6GQ0OLXOPWN', 'Cookie': '__cflb=02DiuEDmJ1gNRaog7BueRQnZrHB1BtXddwSZ21JSLxhSL'}})
        .then(data => {
            console.log(data);
        }).catch(err => {
            console.log(err)
        });
    }
}

export default new Gateway();