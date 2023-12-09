import axios from "axios"

const base = "http://localhost:1337";

class Gateway {

    authorize(body) {
        return axios.post(base+"/cognito/authorize",body,{headers:{'Content-Type':'application/json'}, withCredentials: true})
    }

    authenticate(body) {
        return axios.post(base+"/cognito/authenticate",body,{headers:{'Content-Type':'application/json'}, withCredentials: true});
    }
    generate(body) {
        return axios.post(base+"/s3/generate",{data:body}, {headers:{'Content-Type':'application/json'},withCredentials: true});
    }
    logout() {
        return axios.post(base+'/cognito/logout', {headers:{'Content-Type':'application/json'},withCredentials: true});
    }
}

export default new Gateway();