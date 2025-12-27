import React from 'react'

function Icon({icon, color}) {
    return (
        <div className={`h-9/10 m-0.5 min-w-8 p-0.5 pl-2 pr-2 bg-[#00000048] ${color ? color : 'hover:bg-[#727272ac]'} hover:cursor-pointer rounded flex justify-center items-center text-white`}>
            {icon}
        </div>
    )
}

export default Icon