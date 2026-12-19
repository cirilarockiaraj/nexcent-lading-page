import React from 'react'
import './Communities.css'
import icon1 from './assets/Icon1.svg'
import icon2 from './assets/Icon2.svg'
import icon3 from './assets/Icon3.svg'
import Community from './Community'

const Communities = () => {
    const communities = [
        {
            id: 1,
            icon: icon1,
            title: 'Membership Organisations',
            description: 'Our membership management software provides full automation of membership renewals and payments'
        },
        {
            id: 2,
            icon: icon2,
            title: 'National Associations',
            description: 'Our membership management software provides full automation of membership renewals and payments'
        },
        {
            id: 3,
            icon: icon3,
            title: 'Clubs And Groups',
            description: 'Our membership management software provides full automation of membership renewals and payments'
        }
    ]
  return (
    <div className='communities'>
      <h2>Manage your entire community <br/>in a single system</h2>
      <p>Who is Nextcent suitable for?</p>
      <div className="comunity-card">
        {
          communities.map((community) => (
            <Community key={community.id} community={community} />
          ))
        }
      </div>
    </div>
  )
}

export default Communities
