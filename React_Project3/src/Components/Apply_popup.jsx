import React, { useState } from "react";
import { X } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function Apply_popup({opener}){
      const notify = () => toast("Application is Successfully");
      const [preview,SetPreview] = useState(null)

      function onChnageHandler(e){
        const file = e.target.files[0];
        if(file){
            SetPreview(URL.createObjectURL(file))
        }
      }
    return(
        <div className="min-w-full h-screen fixed backdrop-blur-sm bg-opacity-[0.3] inset-0 flex justify-center items-center flex-col">
            <div>
            <X className="place-self-end" onClick={()=>opener()}/>
            <div className="bg-sky-500 flex flex-col space-y-6 p-5 rounded-2xl">
                <p className="text-left text-xl font-semibold">Apply for the job</p>
                <input className="bg-slate-100 h-12 px-3" placeholder="Name"/>      
                <input type="email" className="bg-slate-100 h-12 px-3" placeholder="Email"/>
                <input  type="file" accept=".pdf" onChange={onChnageHandler}/>
                {preview && <iframe src={preview} width="600" height="400" title="PDF Preview"/>}
                <button className="bg-sky-300 py-2 rounded-2xl" onClick={notify}>Apply</button>
                <ToastContainer position="top-right" autoClose={3000 }hideProgressBar={false} newestOnTop={false} closeOnClickpauseOnHover/>
            </div>
            </div>
        </div>
    );
}