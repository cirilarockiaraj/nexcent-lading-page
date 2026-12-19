import React from 'react'
import Icon1 from './assets/Icon1.svg'
import Icon2 from './assets/Icon2.svg'
import Icon3 from './assets/Icon3.svg'
import Icon4 from './assets/Icon4.svg'
import './Achievements.css'

const Achievements = () => {
    const achievements = [
        {
            id: 1,
            icon: Icon1,
            title: '2,245,341',
            description: 'Members'
        },
        {
            id: 2,
            icon: Icon2,
            title: '46,328',
            description: 'Clubs'
        },
        {
            id: 3,
            icon: Icon3,
            title: '828,867',
            description: 'Event Bookings'
        },
        {
            id: 4,
            icon: Icon4,
            title: '1,926,436',
            description: 'Payments'
        }
    ]
  return (
    <div className='achievements'>
      <div className="left">
        <h2>Helping a local <br/><span>business reinvent itself</span></h2>
        <p>We reached here with our hard work and dedication</p>
      </div>
      <div className="right">
        {achievements.map((achievement) => (
          <div key={achievement.id} className="achievement">
            <img src={achievement.icon} alt={achievement.description} />
            <div className="content">
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Achievements
