import React from 'react'
import { Link } from 'react-router-dom'
import "./Updates.css";

const UpdateCard = ({content}) => {
  return (
    <div className='card'>
      <img src={content.image} alt={`Image ${content.id}`} />
      <div className="card-content">
        <p>{content.description}</p>
        <Link to={`readme?id=${content.id}`}>Readmore <i class="fa-solid fa-arrow-right-long"></i></Link>
      </div>
    </div>
  )
}

export default UpdateCard
