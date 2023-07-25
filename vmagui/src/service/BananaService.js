import axios from "axios"

const base = "https://api.banana.dev";

class BananaService {
    generateImage(body) {
        return axios.post(`${base}/start/v4`, body, {headers:{'Content-Type':'application/json'}});
    }
}

export default new BananaService();