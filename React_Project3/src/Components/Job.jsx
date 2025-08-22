import React from "react";
import Apply_popup from "./Apply_popup";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMycontext } from "./ContextAPI";
import { Bookmark } from 'lucide-react';
import { Heart } from 'lucide-react';



export default function Job({company_name,job,job_type,location,salary,respon=[]}){
    const [isOpne,Setopen] = useState(false);
    const [Tapped,SetTap] = useState(false);
    const [fav,Setfav] = useState(false);
    function openHandler(){
        Setopen(!isOpne)
    }
    const navigate = useNavigate();
    const {logged,SetBM} = useMycontext();
    return(
    <>
    <div className="bg-sky-300 w-sm md:w-lg h-40  md:h-80 p-2 my-3 rounded-2xl shrink-0">
        <div className="flex flex-row justify-between items-center">
            <div className=" flex flex-row space-x-3">
                <p className="text-xl">{job}</p>
                <button>{Tapped ? <Bookmark fill="black" onClick={()=>SetTap(!Tapped)}/>:<Bookmark onClick={()=>SetTap(!Tapped)}/>}</button>
                <button>{fav ? <Heart fill="pink" onClick={()=>Setfav(!fav)}/>:<Heart onClick={()=>{
                    SetBM([...BM,job])
                    Setfav(!fav)}}/>}</button>
            </div>
            <div>
                <button className="bg-sky-400 p-3 rounded-2xl hover:bg-sky-700 " onClick={openHandler}>Apply</button>
            </div>
        </div>
        <p>Company Name: {company_name}</p>
        <p>location: {location}</p>
        <p>Salary: {salary}</p>
        <p>Job type: {job_type}</p>
        <div className="hidden md:flex md:flex-col">
            <p>Responsibilities: </p>
            <ul role="list" className="list-disc marker:text-sky-700 ml-10">
                {respon.map((res,idx)=>(
                    <li key={idx}>{res}</li>
                ))}
            </ul>
        </div>
    </div> 
    {isOpne && <Apply_popup opener={openHandler}/>}
    </>
    )
}