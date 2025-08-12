import React from 'react'
import { useLoaderData } from 'react-router-dom'

const JobDetails = () => {

    const jobDetails = useLoaderData()
  return (
    <div className='job-details'>
      <p><b>Job Title: </b>{jobDetails.title}</p>
      <p><b>Salary: </b>{jobDetails.Salary}</p>
      <p><b>Job Location: </b>{jobDetails.Location}</p>
      <p><b>Description: </b>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto placeat rerum pariatur eum modi tenetur, quas eveniet, assumenda odit consectetur quasi porro maiores esse sequi, deleniti ratione blanditiis est nisi.
      Quisquam molestiae pariatur porro at? Excepturi, sint numquam nihil quasi iste quibusdam commodi, ipsum necessitatibus vel, quos dolorem facilis! Illo temporibus dolorem facere explicabo nam in autem quasi rerum iusto!
      Ex, non animi, corrupti beatae quis rerum impedit quibusdam quae dolorum consectetur dolor sit consequuntur officia. Facilis quas odio quasi tenetur dignissimos, natus, explicabo tempore consectetur, similique rem dolore quisquam.</p>
      <button className='btn'>Apply Now</button>
    </div>
  )
}

export default JobDetails

export const JobDetailsLoader = async ({params})=> {
    const {id} = params;
    const res = await fetch('http://localhost:5000/jobs/' + id)
    if(!res.ok) {
        throw Error('Could NOT Find Job Details')
    }
    return res.json();
}