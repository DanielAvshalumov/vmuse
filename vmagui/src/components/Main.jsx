import { useState, useEffect, useReducer } from 'react'
import NavBar from './NavBar';
import Advanced from './Advanced';
import { Routes, Route } from 'react-router-dom';
import Gateway from "../service/Gateway"
import FileService from "../service/FileService";
import Profile from './Profile';
import Dashboard from './Dashboard';
import Login from './Login';

const Main = ({ token }) => {


    const [resimages, setResImages] = useState([]);
    const [prompt, setPrompt] = useState("");
    const [steps, setSteps] = useState(26);
    const [batch, setBatch] = useState(1);
    const [loading, setLoading] = useState(false);

    let apiKey = "";
    let modelKey = "";

    let modelInputs = {
        jwt: token,
        "input":{
        "prompt": prompt,
        "negative_prompt": "",
        "enable_hr": false,
        "denoising_strength": 0,
        "firstphase_width": 0,
        "firstphase_height": 0,
        "hr_scale": 2,
        "hr_upscaler": "",
        "hr_second_pass_steps": 0,
        "hr_resize_x": 0,
        "hr_resize_y": 0,
        "hr_sampler_name": "",
        "hr_prompt": "",
        "hr_negative_prompt": "",
        "styles": [""],
        "seed": -1,
        "subseed": -1,
        "subseed_strength": 0,
        "seed_resize_from_h": -1,
        "seed_resize_from_w": -1,
        "sampler_name": "Euler",
        "batch_size": 1,
        "n_iter": 1,
        "steps": steps,
        "cfg_scale": 7,
        "width": 512,
        "height": 512,
        "restore_faces": false,
        "tiling": false,
        "do_not_save_samples": false,
        "do_not_save_grid": false,
        "eta": 0,
        "s_min_uncond": 0,
        "s_churn": 0,
        "s_tmax": 0,
        "s_tmin": 0,
        "s_noise": 1,
        "override_settings": {},
        "override_settings_restore_afterwards": false,
        "script_args": [],
        "sampler_index": "Euler",
        "script_name": "",
        "send_images": true,
        "save_images": false,
        "alwayson_scripts": {}
      }}

    let inputJSON = {
        "apiKey" : process.env.API_KEY,
        "modelKey" : process.env.MODEL_KEY,
        "modelInputs" : modelInputs
    }
    
    // Functions
    const handleRequest = async () => {
        setLoading(true);

        const res = await Gateway.generate(modelInputs).then(response => {
            console.log(response);
            let base64Image = response.data.data;
            console.log(base64Image);
            setResImages(base64Image);
        });

        setLoading(false);
        
        console.log(resimages);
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