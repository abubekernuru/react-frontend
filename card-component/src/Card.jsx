import React from 'react'
import abuki from './assets/abuki.jpg'

const Card = () => {
    return (
        <div className='card'>
        <img className='card-img' src={abuki} alt="image" />
        <h1 className='card-title'>Abubeker Nuru</h1>
        <p className='card-desc'>A passionate expert full stack developer, who builts web apps, mobile apps that millions of people are using.</p>
        </div>
    )
}

export default Card
