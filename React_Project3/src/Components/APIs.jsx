import React, { useEffect, useState } from "react";
import axios from "axios";
import { data } from "react-router-dom";



export default function APIs(){

    const[json_data,SetJson] = useState([])
    useEffect(()=>{
        const fetch = async()=>{
            try{
                const response = await axios.get("https://jsonplaceholder.typicode.com/posts")
                if(response.status==200 && response.data){
                    SetJson(response.data)
                }
            }
            catch(e){
                console.log(e)
            }
        }
        fetch()
    },[])


    return(
        <div className="m-5">
            <ul className="flex flex-col space-y-3">
                {json_data.map((data,idx)=>(
                    <li key={idx}>
                        {data.title}
                    </li>
                ))}
            </ul>
        </div>
    )
}