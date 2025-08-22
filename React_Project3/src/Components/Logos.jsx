import React from "react";
import logo from "../assets/banner.jpg"

export default function Logos({banner,name}){

    return(
        <div className="h-56 w-46 bg-slate-100 my-5 rounded-2xl shrink-0">
            <img src={logo} className="h-2/4 w-3/4 mx-auto pt-3 rounded-full "/>
            <p className="text-center mt-5 text-lg font-semibold">{name}</p>
        </div>
    )
}