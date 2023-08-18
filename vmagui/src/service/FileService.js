import axios from "axios"

const base = "http://localhost:1337";

class FileService {
    uploadImageS3(body) {
        return axios.post(base+"/upload", body, {headers:{'Content-Type':'multipart/form-data'}});
    }

    uploadGenImageS3(body) {
        return axios.post(base+"/upload/gen", body, {header:{'Content-Type':'application/json'}});
    }

    getImagesS3() {
        return axios.get(base+"/album", {headers:{'Content-Type':'application/json'}})
    }
}

export default new FileService();