import React from "react";
import Logos from "./Logos";
import Job from "./Job";

export default function Com_logos(){
    const techCompanies = [
  {
    name: "Apple",
    logo: "A sleek, bitten apple – usually in black, silver, or white."
  },
  {
    name: "Microsoft",
    logo: "A four-colored (red, green, blue, yellow) square grid."
  },
  {
    name: "Google",
    logo: "The word 'Google' in multicolored letters (blue, red, yellow, green)."
  },
  {
    name: "Amazon",
    logo: "The word 'Amazon' with a yellow arrow from A to Z (smile-shaped)."
  },
  {
    name: "Meta",
    logo: "A blue infinity loop, representing the metaverse."
  },
  {
    name: "Samsung",
    logo: "The name ‘Samsung’ in simple blue or white text."
  },
  {
    name: "Intel",
    logo: "Stylized ‘Intel’ wordmark, often with a circular swirl (older) or minimal sans-serif (modern)."
  },
  {
    name: "NVIDIA",
    logo: "A stylized green eye with ‘NVIDIA’ text."
  },
  {
    name: "IBM",
    logo: "Blue 'IBM' letters with horizontal stripes (8-bar logo)."
  },
  {
    name: "Adobe",
    logo: "A stylized red ‘A’ or red box with ‘Adobe’ written next to it."
  }
];

    return(
        <div className="min-w-full mx-3">
            <p className="text-2xl">Companies</p>
            <div className="flex flex-row overflow-x-scroll space-x-6">
                {techCompanies.map((com,idx)=>(
                    <Logos name={com.name} key={idx} />
                ))}
            </div>
        </div>
    )
}