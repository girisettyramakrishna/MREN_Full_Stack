import React from "react";

export default function Footer(){
    return(
        <footer className="min-w-full bg-sky-400 flex justify-center items-center py-5 md:py-10">
            <ul className="flex flex-col md:flex-row justify-between space-y-4 md:space-x-4 items-center">
                <li className="hover:decoration-black">Home</li>
                <li className="hover:decoration-black">About Us</li>
                <li className="hover:decoration-black">Policies</li>
                <li className="hover:decoration-black">Contact Us</li>
                <li></li>
            </ul>
        </footer>
    );
}