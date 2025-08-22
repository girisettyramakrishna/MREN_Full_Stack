import React from "react";
import JobListings from "./JobListings";
import Hero from "./Hero";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import Com_logos from "./Com_logos";

export default function Home(){
    return(
        <>
        <Hero/>
        <Com_logos/>
        <JobListings/>
        <Footer/>
        </>
    )
}