import axios from "axios"

const base = "http://localhost:1337";

class Gateway {
    authenticate(body) {
        return axios.post(base+"/auth",body,{headers:{'Content-Type':'application/json'}, withCredentials: true});
    }
    generate(body) {
        return axios.post(base+"/generate",{data:body}, {headers:{'Content-Type':'application/json'},withCredentials: true});
    }
    setSesh() {
        return axios.get(base+'/set');
    }
    getCredentials() {
        return axios.get(base+'/get');
    }
}

export default new Gateway();