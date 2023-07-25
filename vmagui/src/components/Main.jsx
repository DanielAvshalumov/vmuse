import { useState, useEffect, useReducer } from 'react'
import NavBar from './NavBar';
import Advanced from './Advanced';
import { Routes, Route } from 'react-router-dom';
import BananaService from "../service/BananaService"
import FileService from "../service/FileService";
import Profile from './Profile';
import Dashboard from './Dashboard';

const Main = () => {


    const [resimages, setResImages] = useState([]);
    const [prompt, setPrompt] = useState("");
    const [steps, setSteps] = useState(26);
    const [batch, setBatch] = useState(1);
    const [loading, setLoading] = useState(false);

    let apiKey = "b416ef6e-38a2-458c-9c9b-8fa97021f48b";
    let modelKey = "1edcca19-3f4e-4604-a95d-63bbd95dec68";

    let modelInputs = {
        "endpoint": "txt2img",
        "params": {
          "prompt": prompt,
          "negative_prompt": "cartoonish, low quality",
          "steps": steps,
          "sampler_name": "Euler a",
          "cfg_scale": 7.5,
          "seed": -1,
          "batch_size": batch,
          "n_iter": 1,
          "width": 512,
          "height": 512,
          "tiling": false
        }
      }

    let inputJSON = {
        "apiKey" : apiKey,
        "modelKey" : modelKey,
        "modelInputs" : modelInputs
    }

    
    // Functions
    const handleRequest = async () => {
        setLoading(true);
        const res = await BananaService.generateImage(inputJSON).then(response => {
            console.log(response);
            let base64Image = response.data.modelOutputs[0].images;
            console.log(base64Image);
            setResImages(base64Image)
        });
        setLoading(false);
        console.log(resimages)
    }

    // Side Effects
    useEffect(() => {
        console.log("IMAGES",resimages);
    },[resimages]);

    useEffect(() => {
        console.log(modelInputs);
    },[prompt,steps,batch]);

    // Dom Elements
    
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/advanced" element={
                    <Advanced
                        loading={loading}
                        setLoading={setLoading}
                        setBatch={setBatch} 
                        setSteps={setSteps} 
                        setPrompt={setPrompt} 
                        resimages={resimages}
                        handleRequest={handleRequest}/>} 
                    />
                <Route path="/profile" element={
                    <Profile 
                        setLoading={setLoading}
                        loading={loading}
                        />}
                    />
                <Route path="/dashboard" element={
                    <Dashboard
                        resimages={resimages}
                        loading={loading}
                         />} 
                    />
            </Routes>
        </>
    )
}

export default Main;