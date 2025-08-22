import React, { useState } from "react";
import Job from "./Job";
import { useNavigate } from "react-router-dom";
export default function JobListings() {
  const navigate = useNavigate()
  const jobListings = [
    {
      company_name: "TechNova Inc.",
      job: "Frontend Developer",
      job_type: "Full-time",
      location: "New York, NY",
      salary: "$90,000 - $110,000",
      responsibilities: [
        "Develop responsive UI components using React.js",
        "Collaborate with designers and backend developers",
        "Optimize application performance",
        "Maintain code quality through testing and reviews"
      ]
    },
    {
      company_name: "CloudWave Solutions",
      job: "React Native Engineer",
      job_type: "Remote",
      location: "Remote",
      salary: "$80,000 - $100,000",
      responsibilities: [
        "Build cross-platform mobile applications",
        "Integrate RESTful APIs and third-party libraries",
        "Write unit and integration tests",
        "Participate in daily standups and agile workflows"
      ]
    },
    {
      company_name: "ByteForge",
      job: "Full Stack Developer",
      job_type: "Part-time",
      location: "Austin, TX",
      salary: "$45/hr",
      responsibilities: [
        "Develop frontend and backend using React and Node.js",
        "Work closely with the database and API layers",
        "Deploy code using CI/CD pipelines",
        "Handle basic DevOps tasks"
      ]
    },
    {
      company_name: "InnovaWorks",
      job: "React Developer Intern",
      job_type: "Part-time",
      location: "San Francisco, CA",
      salary: "$25/hr",
      responsibilities: [
        "Assist in developing UI components",
        "Write reusable React code and hooks",
        "Shadow senior developers in agile sprints",
        "Fix bugs and write documentation"
      ]
    },
    {
      company_name: "Zenith Systems",
      job: "Senior React Developer",
      job_type: "Full-time",
      location: "Seattle, WA",
      salary: "$120,000 - $140,000",
      responsibilities: [
        "Lead frontend architecture using React and Redux",
        "Mentor junior developers",
        "Conduct code reviews and enforce best practices",
        "Work with product managers to define UI/UX goals"
      ]
    }
  ];

  const [jobType, setJobType] = useState("All");
  const [filteredJobs, setFilteredJobs] = useState(jobListings);

  function jobtypeHandler(type) {
    setJobType(type);

    if (type === "All") {
      setFilteredJobs(jobListings);
    } else {
      const filtered = jobListings.filter((job) => job.job_type === type);
      setFilteredJobs(filtered);
    }
  }

  return (
    <div className="min-w-full mx-3 md:mx-5">
      <div className="flex flex-col mb-5 space-y-2 md:flex-row md:justify-between md:items-center">
        <p className="text-2xl">Jobs for you to Apply</p>
        <div className="space-x-4">
          <label>Job-type:</label>
          <select
            className="md:mr-10"
            value={jobType}
            onChange={(e) => jobtypeHandler(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
      </div>
      <div className="md:overflow-y-scroll md:flex md:flex-row md:space-x-4 shrink-0">
        {filteredJobs.map((job, idx) => (
          <Job
            key={idx}
            company_name={job.company_name}
            job={job.job}
            salary={job.salary}
            job_type={job.job_type}
            location={job.location}
            respon={job.responsibilities}
          />
        ))}
        <button className='mx-10 shrink-0 text-sky-600 my-auto hover:underline' onClick={()=>{navigate("/all_jobs")}}>See more</button>
      </div>
    </div>
  );
}
