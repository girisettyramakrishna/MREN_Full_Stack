import JobModel from '../models/Job.model.js'; // Added .js and consistent naming

export const createJob = async (req, res) => {
    try {
        const { title, description, company, location, salary, requirements, stream, experience, job_type, position } = req.body;

        // Validate input
        if (!title || !description || !company || !location || !salary || 
            !requirements || !stream || !experience || !job_type || !position) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Create job - using JobModel consistently
        const newJob = await JobModel.create({
            title,
            description,
            company,
            location, // Fixed case to match destructuring
            salary,
            requirements,
            stream,
            experience,
            job_type,
            position
        });

        return res.status(201).json({
            success: true,
            message: 'Job created successfully',
            job: newJob
        });

    } catch (error) {
        console.error('Job creation error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}


export const getAllJobs = async (req, res) => {
    try {

        const { search = '', page = 1, limit = 10 } = req.query;

        const filter = search 
            ? {
                $or: [
                    { title: { $regex: search, $options: 'i' } },
                    { company: { $regex: search, $options: 'i' } },
                    { location: { $regex: search, $options: 'i' } }
                ]
            }
            : {};

        // Pagination logic
        const skip = (page - 1) * limit; 
        const [jobs, totalJobs] = await Promise.all([
            JobModel.find(filter)
                    .skip(skip)
                    .limit(Number(limit))
                    .sort({ createdAt: -1 }), // Sort by creation date, newest first
            JobModel.countDocuments(filter)
        ]);
        res.status(200).json({
            total,
            page: Number(page),
            pages: Math.ceil(totalJobs / limit),
            jobs
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });   
    }
};  

        
        
    

export const getJobById = async (req, res) => {
    try {
        const id = req.params.id;
        const job = await JobModel.findById(id);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }
        return res.status(200).json({
            success: true,
            job
        
            
        })

        
        
        } catch (error) {
        console.error('Error fetching job by ID:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });


    }
}

export const updateJob = async(req, res) => {
    try {
        const id  = req.params.id
        const { title, description, company, location, salary, requirements, stream, experience, job_type, position } = req.body;
        const job = await JobModel.findByIdAndUpdate(id, {$set:req.body}, { new: true });
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }
        return res.status(200).json({   
            success: true,
            message: 'Job updated successfully',
            job: job
        });a
    }
    catch (error) {
        console.error('Error updating job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        }); 

    }
}

export const deleteJob = async (req, res) => {
    try {
        const id = req.params.id;
        const job = await JobModel.findByIdAndDelete(id);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            
            });


        }
        return res.status(200).json({
            success: true,
            message: 'Job deleted successfully'
        });

    }
    catch (error) {
        console.error('Error deleting job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}
  
        
        

