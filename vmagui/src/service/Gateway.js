import axios from "axios"

const base = "https://rwz4gyjmc2.execute-api.us-east-2.amazonaws.com/v2/znaawg0pynu908/runsync";

class Gateway {
    generateImage(body) {
        return axios.post(`${base}/v2/znaawg0pynu908/runsync`, body, {headers:{'Content-Type':'application/json', "Authorization": process.env.MEME}});
    }
}

export default new Gateway();