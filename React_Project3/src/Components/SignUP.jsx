import React from "react";

export default function SignUP(){
    return(
        <div className="min-w-full h-screen flex justify-center items-center">
            <div className="bg-sky-300 flex flex-col p-8 space-y-5 rounded-2xl shadow-2xl w-sm">
                <p className="text-2xl text-left font-mono">Create your Accout</p>
                <input type="text" className="bg-slate-100 h-12 px-3" placeholder="your Name"/>
                <input type="email" className="bg-slate-100 h-12 px-3" placeholder="your Email"/>
                <input type="password" className="bg-slate-100 h-12 px-3" placeholder="your password"/>
                <input type="password" className="bg-slate-100 h-12 px-3" placeholder="confirm password"/>
                <button className="bg-sky-100 py-2 rounded-2xl hover:bg-sky-400" onClick={()=>{SetLogged(true)}}>Signup</button>
            </div>
        </div>
    )
}