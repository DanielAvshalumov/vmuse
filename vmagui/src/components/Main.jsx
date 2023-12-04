import { useState, useEffect, useReducer } from 'react'
import NavBar from './NavBar';
import Advanced from './Advanced';
import { Routes, Route } from 'react-router-dom';
import Gateway from "../service/Gateway"
import FileService from "../service/FileService";
import Profile from './Profile';
import Dashboard from './Dashboard';
import Login from './Login';

const Main = ({ token, username }) => {


    const [resimages, setResImages] = useState([]);
    const [prompt, setPrompt] = useState("");
    const [steps, setSteps] = useState(26);
    const [batch, setBatch] = useState(1);
    const [cfg, setCfg] = useState(7)
    const [loading, setLoading] = useState(false);
    
    let DAO = {
        jwt: token,
        body:{
        "input":{
        "prompt": prompt,
        "negative_prompt": "blurry, logo, watermark, signature, cropped, out of frame, worst quality, low quality, jpeg artifacts, poorly lit, overexposed, underexposed, glitch, error, out of focus, (semi-realistic, cgi, 3d, render, sketch, cartoon, drawing, digital art, anime, manga:1.3), amateur, (poorly drawn hands, poorly drawn face:1.2), deformed iris, deformed pupils, morbid, duplicate, mutilated, extra fingers, mutated hands, poorly drawn eyes, mutation, deformed, dehydrated, bad anatomy, bad proportions, extra limbs, cloned face, disfigured, gross proportions, malformed limbs, missing arms, missing legs, extra arms, extra legs, fused fingers, too many fingers, long neck, incoherent",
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
        "batch_size": batch,
        "n_iter": 1,
        "steps": steps,
        "cfg_scale": cfg,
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
        "alwayson_scripts": {}}
      }}
    
    // Functions
    const handleRequest = async () => {
        setLoading(true);
        console.log('started')
        let steps = DAO.body["input"]["steps"];
        let batch = DAO.body["input"]["batch_size"];
        let cfg = DAO.body["input"]["cfg_scale"];
        console.log(steps, batch, cfg);
        console.log((typeof(steps) , typeof(batch), typeof(cfg)));
        if(typeof(steps) != "number" || typeof(batch) != "number" || typeof(cfg) != "number")  {
            console.log("I cant let you do that dave");
            console.log('failed');
        } else {
            const res = await Gateway.generate(DAO).then(response => {
                console.log(response);
                let base64Image = response.data.data;
                console.log(base64Image);
                setResImages(base64Image);
            }).catch(err => {
                console.log(err);
            });
        }
        setLoading(false);
        console.log(resimages);
    }

    // Side Effects
    useEffect(() => {
        console.log("IMAGES",resimages);
    },[resimages]);

  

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
                        setCfg={setCfg} 
                        resimages={resimages}
                        handleRequest={handleRequest}/>} 
                    />
                <Route path="/profile" element={
                    <Profile 
                        setLoading={setLoading}
                        loading={loading}
                        username={username}
                        />}
                    />
                <Route path="/dashboard" element={
                    <Dashboard
                        prompt={prompt}
                        setPrompt={setPrompt}
                        resimages={resimages}
                        loading={loading}
                        handleRequest={handleRequest}
                         />} 
                    />
            </Routes>
        </>
    )
}

export default Main;