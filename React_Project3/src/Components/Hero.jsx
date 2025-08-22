import React from "react";
import banner from"../assets/banner.webp"

export default function Hero(){
    return(
        <div className={`min-w-full  h-4/6 flex flex-col md:flex-row justify-center items-center space-y-5 md:space-x-2 bg-cover bg-center bg-fixed`} style={{backgroundImage:`url(${banner})`}}>
            <input type="search" placeholder="Job title" className="h-16 w-xs  md:w-sm px-3 rounded-2xl bg-sky-100 shadow-2xs"/>
            <input type="search" placeholder="City" className="h-16 w-xs  md:w-2xs bg-sky-100 px-3 rounded-2xl shadow-2xs"/>
            <button className="bg-sky-400 h-12 md:h-16 w-xs md:w-36 md:px-5 rounded-2xl  text-white hover:bg-sky-700  focus:bg-sky-700 shadow-xs">Serach</button>
            <p></p>
        </div>
    );
}