import React from "react";
import { useMycontext } from "./ContextAPI";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Login(){
    const{watch,handleSubmit,register,reset,formState:{errors}} = useForm({defaultValues:{
        Email:'',
        Password:''
    }});
    const {logged,SetLogged} = useMycontext();
    const navigate = useNavigate()

    function SubmitHandler(data){
        console.log(data)
        reset()
        SetLogged(true)
        navigate('/')
    }
    return(
        <div className="min-w-full h-screen flex justify-center items-center">
            <form className="bg-sky-300 flex flex-col p-8 space-y-5 rounded-2xl shadow-2xl" onSubmit={handleSubmit(SubmitHandler)}>
                <p className="text-2xl text-left font-mono">Login in your Account</p>
                <input {...register("Email",{required:{value:true,message:"Email is required"}})}className="bg-slate-100 h-12 px-3" placeholder="your Email"/>
                {errors.Email && <span className="text-red-500">{errors.Email.message}</span>}
                <input type="password" {...register("Password",{required:{value:true,message:"Password is required"}})} className="bg-slate-100 h-12 px-3" placeholder="your password"/>
                {errors.Password && <span className="text-red-500">{errors.Password.message}</span>}
                <button className="bg-sky-100 py-2 rounded-2xl hover:bg-sky-400" type="submit">Login</button>
            </form>
        </div>
    );
}