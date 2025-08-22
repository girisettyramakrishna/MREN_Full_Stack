import React from "react";
import logo from "../assets/react.svg"
import { Link } from "react-router-dom";
import { useMycontext } from "./ContextAPI";
import { Moon,Sun,Bell } from 'lucide-react';
import { CircleUser } from 'lucide-react';


export default function NavBar(){
    const {logged,theme,SetTheme} = useMycontext()
    return(
        <nav className="sticky top-0 z-50 min-w-full bg-sky-400 flex flex-row justify-around items-center py-2">
            <div>
                <img src={logo} className="object-contain"/>
            </div>
            {logged &&
            <div className="hidden md:flex">
                <ul className="space-x-5 bg-sky-200  rounded-2xl">
                    <Link to={'/'}><button className="hover:bg-sky-700 py-4 pl-3 hover:rounded-l-2xl">Home</button></Link>
                    <button className="hover:bg-sky-700 py-4 ">Jobs</button>
                    <button className="hover:bg-sky-700 py-4 ">Companies</button>
                    <button className="hover:bg-sky-700 py-4 pr-3 hover:rounded-r-2xl">Applications</button>
                </ul>
            </div>
            }
            <div className="space-x-4 flex flex-row items-center">
                {logged ?<> <button className="bg-sky-200 p-3 rounded-2xl hover:bg-sky-700">LogOut</button>
                <button onClick={()=>{
                    SetTheme(theme==='white'?'dark':'white')
                }}>
                    {theme==='white'?<Moon size={30}  className="text-sky-200"/>:<Sun size={30} className="text-sky-200"/>}
                </button>
                <button className="relative flex">
                    <span className="absolute inline-flex bottom-4 left-5 text-5xl animate-wiggle rounded-full bg-sky-400 opacity-75">.</span>
                    <Bell className="text-sky-200 relative inline-flex "/>
                </button>
                <button><CircleUser className="text-sky-200"/></button>
                </>:
                <>
                <Link to={"/login"}><button className="bg-sky-200 p-3 rounded-2xl hover:bg-sky-700">Login</button></Link>
                <Link to={"/signup"}><button className="bg-sky-200 p-3 rounded-2xl hover:bg-sky-700">Signup</button></Link>
                </>
                }
            </div>
        </nav>
    )
}



                                      