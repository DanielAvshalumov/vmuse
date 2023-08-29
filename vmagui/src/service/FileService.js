import axios from "axios"

const base = "http://localhost:1337";

class FileService {
    uploadImageS3(body) {
        return axios.post(base+"/s3/upload/train", body, {headers:{'Content-Type':'multipart/form-data'}, withCredentials: true});
    }

    uploadGenImageS3(body) {
        return axios.post(base+"/s3/upload/gen", body, {header:{'Content-Type':'application/json'}});
    }

    getImagesS3() {
        return axios.get(base+"/s3/album", {headers:{'Content-Type':'application/json'}, withCredentials: true});
    }

    deleteImageS3(param) {
        return axios.delete(base+`/s3/delete-image/${encodeURIComponent(param)}`, {headers:{'Content-Type':'application/json'}, withCredentials: true});
    }
}

export default new FileService();