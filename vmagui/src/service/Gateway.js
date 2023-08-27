import axios from "axios"

const base = "http://localhost:1337";

class Gateway {
    authenticate(body) {
        return axios.post(base+"/cognito/auth",body,{headers:{'Content-Type':'application/json'}, withCredentials: true});
    }
    generate(body) {
        return axios.post(base+"/s3/generate",{data:body}, {headers:{'Content-Type':'application/json'},withCredentials: true});
    }
}

export default new Gateway();