import React from 'react'

function ApplicationsHeader({ onClose }) {
    return (
        <header className='h-1/16 bg-stone-900 flex justify-start header'>
            <div className='flex gap-1 items-center ml-5'>
                <div className='bg-red-500 rounded-full w-3 h-3' onClick={onClose}></div>
                <div className='bg-yellow-500 rounded-full w-3 h-3'></div>
                <div className='bg-purple-500 rounded-full w-3 h-3'></div>
            </div>
        </header>
    )
}

export default ApplicationsHeader