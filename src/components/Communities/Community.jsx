import React from 'react'

const Community = ({community}) => {
  return (
    <div className='community'>
      <img src={community.icon} alt={community.title} />
      <h3>{community.title}</h3>
      <p>{community.description}</p>
    </div>
  )
}

export default Community
