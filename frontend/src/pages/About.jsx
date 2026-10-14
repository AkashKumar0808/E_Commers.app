import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}></Title>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600' src={assets.about_img} alt="" />
        <div>
          <p>Its all about the product</p>
          <p>This is about.jsx file</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>text in about.jsx</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}></Title>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 pt-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>This page tells about the quality of our product</p>
        </div>
        <div className='border px-10 md:px-16 pt-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>This page tells that it is user-friendly app</p>
        </div>
        <div className='border px-10 md:px-16 pt-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team of dedicated professionals is here to assist you.</p>
        </div>

      </div>
      <NewsletterBox/>

    </div>
  )
}

export default About