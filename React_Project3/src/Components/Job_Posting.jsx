import React from "react";
import { useForm } from "react-hook-form";


export default function Job_Posting(){
    const{reset,register,handleSubmit,formState:{errors}} = useForm({defaultValues:{
        Email:'',
        Job_type:'',
        responsibilities:[
        "Lead frontend architecture using React and Redux",
        "Mentor junior developers",
        "Conduct code reviews and enforce best practices",
        "Work with product managers to define UI/UX goals"
      ],
        salary:'',
        location:'',
        job:'',
        company_name:'',
        date: new Date()
    }})


    function SubmitHandler(data){
        console.log(data)
        reset();
    }

    return(
         <div className="min-w-full h-screen flex justify-center items-center">
            <form className="bg-sky-300 flex flex-col p-8 space-y-5 rounded-2xl shadow-2xl" onSubmit={handleSubmit(SubmitHandler)}>
                <p className="text-2xl text-left font-mono">Login in your Account</p>
                <input {...register("Email",{required:{value:true,message:"Email is required"}})}className="bg-slate-100 h-12 px-3" placeholder="your Email"/>
                {errors.Email && <span className="text-red-500">{errors.Email.message}</span>}
                <input type="text" {...register("company_name",{required:{value:true,message:"Company Name is required"}})} className="bg-slate-100 h-12 px-3" placeholder="Add Company Name"/>
                {errors.company_name && <span className="text-red-500">{errors.company_name.message}</span>}
                <input type="text" {...register("job",{required:{value:true,message:"Job is required"}})} className="bg-slate-100 h-12 px-3" placeholder="Add Position"/>
                {errors.job && <span className="text-red-500">{errors.job.message}</span>}
                <input type="text" {...register("salary",{required:{value:true,message:"Salary is required"}})} className="bg-slate-100 h-12 px-3" placeholder="Add Salary"/>
                {errors.salary && <span className="text-red-500">{errors.salary.message}</span>}
                <input type="text" {...register("location",{required:{value:true,message:"location is required"}})} className="bg-slate-100 h-12 px-3" placeholder="Add Location"/>
                {errors.location && <span className="text-red-500">{errors.location.message}</span>}
                <input type="text" {...register("Job_type",{required:{value:true,message:"Job Type is required"}})} className="bg-slate-100 h-12 px-3" placeholder="Add Job Type"/>
                {errors.Job_type && <span className="text-red-500">{errors.company_name.message}</span>}

                <button className="bg-sky-100 py-2 rounded-2xl hover:bg-sky-400" type="submit">Add Job</button>
            </form>
        </div>
    )
}