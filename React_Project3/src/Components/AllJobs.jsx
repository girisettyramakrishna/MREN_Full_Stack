import React from "react";
import Job from "./Job";
import { useState } from "react";
import {X} from 'lucide-react'
import { Menu } from 'lucide-react';
import { useNavigate } from "react-router-dom";

export default function AllJobs(){
    const jobTitles = ["Frontend Developer", "Backend Developer", "Full Stack Engineer", "UI/UX Designer"];
    const companies = ["TechNova Inc.", "InnoWave LLC", "CodeCrafters", "DevSync Corp"];
    const locations = ["New York, NY", "San Francisco, CA", "Austin, TX", "Remote"];
    const salaryRanges = ["$80,000 - $100,000", "$90,000 - $110,000", "$100,000 - $120,000", "$70,000 - $90,000"];
    const responsibilities = [
  "Develop responsive UI components",
  "Collaborate with cross-functional teams",
  "Optimize application performance",
  "Write clean and maintainable code",
  "Conduct code reviews",
  "Write unit and integration tests"];
  const jobData = [];
  for (let i = 0; i < 50; i++) {
  jobData.push({
    id: i + 1,
    company_name: companies[i % companies.length],
    job: jobTitles[i % jobTitles.length],
    job_type: i % 2 === 0 ? "Full-time" : "Part-time",
    location: locations[i % locations.length],
    salary: salaryRanges[i % salaryRanges.length],
    responsibilities: responsibilities.slice(0, (i % responsibilities.length) + 1)
  });
  
  }
  const[isopen,Setopen] = useState(false);

  const [All_Jobs,SetAllJobs] = useState(jobData)

  function filter_Handler(type){
    console.log(type)
    if(type=="All"){
        SetAllJobs(jobData)
    }
    else{
        const jobs = jobData.filter((job)=>job.job_type === type)
        SetAllJobs(jobs)
    }
  }

  const navigate = useNavigate();

return(
        <div className="min-w-full min-h-screen flex flex-row ">
            {isopen ?
            <div className="flex flex-col bg-slate-400 w-80 md:w-60 p-3">
                <button onClick={()=>{Setopen(!isopen)}} className="place-self-end"><X/></button>
                <label className="mt-5 mb-2">Job-type</label>
                <select className="bg-slate-50" onChange={(e)=>filter_Handler(e.target.value)}>
                    <option value={"All"}>All</option>
                    <option value={"Full-time"}>Full-time</option>
                    <option value={"Part-time"}>Part-time</option>
                    <option value={"Remote"}>Remote</option>
                </select>

                <label className="mt-5 mb-2">Salary Range</label>
                <select className="bg-slate-100" >
                    <option > above 10,000 </option>
                    <option>above 50,000</option>
                    <option>above 100,000</option>
                </select>
                <button className="bg-sky-400 my-5 py-3 rounded-2xl font-medium hover:bg-sky-700 focus:bg-sky-700" onClick={()=>navigate('/post')}>Add a Job</button>

            </div> :<div className="m-5 absolute" > <button className="bg-sky-400 p-3 rounded-full" onClick={()=>{Setopen(!isopen)}}><Menu/></button></div>
            }              
            <p className="text-lg">{All_Jobs.length} Jobs are found</p>
            <div className="grid grid-cols-1 md:grid-cols-3  gap-6 p-6 shrink-0 mt-19">   
                {All_Jobs.length>0 ?All_Jobs.map((job, idx) => (
                    <div key={idx}>
                        <Job
                        company_name={job.company_name}
                        job={job.job}
                        salary={job.salary}
                        job_type={job.job_type}
                        location={job.location}
                        respon={job.responsibilities}/>
                    </div>)):<p>No Jobs found</p>}
            </div>
        </div>

    );
}

