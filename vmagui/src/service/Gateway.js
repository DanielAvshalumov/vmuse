import axios from "axios"

const base = "http://localhost:1337";

class Gateway {
    authenticate() {
        return axios.post(base+"/auth", {headers:{'Content-Type':'application/json'}})
    }
    generate(body) {
        return axios.post(base+"/generate",{data:body}, {headers:{'Content-Type':'application/json'}});
    }
}

export default new Gateway();