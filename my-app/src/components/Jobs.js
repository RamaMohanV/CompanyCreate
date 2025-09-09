import React from 'react';
import { useSelector } from 'react-redux';
import { Card, Button } from 'react-bootstrap';


function Jobs(){

    const jobs=useSelector((state)=>state.jobs.jobs);
    return(
 <div className="container my-5">
<h2>Job Openings</h2>
<div className='row'>
    {jobs.map((job)=>(
        <div key={jobs.id} className="col-md-4 col-sm-6 my-2">
             <Card>
                <Card.Body>
                     <Card.Title>{job.title}</Card.Title>
             <Card.Text>Location: {job.location}</Card.Text>
                <Button variant="primary">Apply Now</Button>
                </Card.Body>
             </Card>
        </div>
    ))}
</div>
 </div>

    );
}export default Jobs;