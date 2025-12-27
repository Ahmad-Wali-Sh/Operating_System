import React from 'react'
import { GrPowerShutdown } from "react-icons/gr";
import Icon from '../../shared/components/Icon';
import { IoWifi } from "react-icons/io5";
import { IoBatteryChargingSharp } from "react-icons/io5";
import { IoVolumeHigh } from "react-icons/io5";


function Header() {
    return (
        <header className='h-1/22 bg-stone-800 flex justify-between'>
            <div className='h-full flex'>
                <Icon icon={<GrPowerShutdown color='white'/>}  color={'hover:bg-red-400'} />
            </div>
            <div className='h-full flex flex-row-reverse'>
                <Icon icon={'2 Dec 2025 | 04:05 PM'}/>
                <Icon icon={<IoWifi color='white' />} />
                <Icon icon={<IoBatteryChargingSharp color='white'/>} />
                <Icon icon={<IoVolumeHigh color='white'/>} />
                <Icon icon={'ENG'} />
                
            </div>
        </header>
    )
}

export default Header