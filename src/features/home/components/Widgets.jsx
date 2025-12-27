import React from 'react'

function Widgets() {
    return (
        <div className='bg-[#00000048] backdrop-blur-2xl shadow-2xl h-120 w-2/10 mt-8 p-4 rounded-xl gap-1 grid grid-cols-2 grid-rows-4'>
            <div className='rounded h-full overflow-hidden p-1'>
                <img className='w-full h-full' src='assets/images/widget/clock.PNG' />
            </div>
            <div className=' rounded overflow-hidden flex justify-center items-center'>
                <img className='w-full h-full' src='assets/images/widget/music.PNG' />
            </div>
            <div className='rounded col-span-2 overflow-hidden'>
                <div className='w-full h-full p-1 rounded-xl overflow-hidden'>
                    <img src="assets/images/background1.png" className='w-full h-full rounded' />
                </div>
            </div>
            <div className=' rounded'>
                <img className='w-full h-full' src='assets/images/widget/calendar.PNG' />
            </div>
            <div className=' rounded'>
                <img className='w-full h-full' src='assets/images/widget/weather.PNG' />
            </div>
            <div className='rounded-2xl col-span-2 p-3 border border-stone-500'>
                <div>
                    <h1 className='text-xl text-white'>Elon Musk</h1>
                    <p className='text-gray-400 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
            </div>
        </div>
    )
}

export default Widgets