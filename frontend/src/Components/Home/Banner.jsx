import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Hero from '../../Assets/img/hero.png';

const Banner = () => {
  return (
    <div className=' flex max-w-[1440px] mx-auto flex-col md:flex-row items-center justify-between  min-h-screen pt-20'>
        <div className='w-full md:w-1/2 flex flex-col gap-2'>
        <p className='uppercase text-[20px]'>Your Journey to Fluency Starts Here.</p>
            <h1 className='text-3xl md:text-[44px] uppercase font-bold text-[#3b25c1]'>
                <Typewriter
                    words={[
                        'Learn Languages Faster',
                        'Interactive Lessons for You',
                        'Communicate Confidently'
                    ]}
                    loop={true}
                    cursor
                    cursorStyle='|'
                    typeSpeed={70}
                    deleteSpeed={10}
                    delaySpeed={1000}
                />
            </h1>

            <p className='text-gray-700 text-[20px]'>
               With our interactive lessons, you can practice speaking, improve your vocabulary  and gain confidence in real-world conversations. Our platform tracks your progress, provides personalized feedback, and helps you overcome challenges along the way.

            </p>

            <button className='btn btn-primary w-[130px] '>Get Started</button>
        </div>
        <div className='w-full md:w-1/2 flex justify-end items-center  '>
            <img src={Hero} alt="heroimg" className='w-[85%]'/>
        </div>
    </div>
  );
}

export default Banner;
