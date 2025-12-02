import { useState } from 'react'

import imgCardHeader from '../assets/img/illustration-article.svg'
import imgAvatar from '../assets/img/image-avatar.webp'

const Card = () => {
  return (
    <div className='max-w-sm bg-white p-4 border rounded-xl shadow-[8px_8px_0_0_#000000] flex flex-col justify-center gap-4'>
      <img src={imgCardHeader} alt='Card Header' className='w-full h-auto' />

      <span className='inline-flex w-fit items-center bg-yellow px-3 py-1 rounded-sm statusBadge'>
        Learning
      </span>

      <p className='published'>Published 21 Dec 2023</p>

      <h1 className='text-2xl'>HTML & CSS foundations</h1>

      <p className='text-gray-500'>These languages are the backbone of every website, defining structure, content, and presentation.</p>

      <div className='flex items-center gap-4'>
        <img src={imgAvatar} alt='Default avatar' className='max-w-8 h-auto' />
        <p className='autor'>Greg Hooper</p>
      </div>
    </div>
  )
}

export default Card
