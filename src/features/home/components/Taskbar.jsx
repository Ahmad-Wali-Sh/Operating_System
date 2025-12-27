import React, { useState } from 'react';
import { FaWindows, FaCog, FaCalculator, FaCalendarAlt, FaChrome, FaPlayCircle, FaDeskpro } from 'react-icons/fa';
import TaskIcons from '../../shared/components/TaskIcons';
import { IoDesktopSharp } from "react-icons/io5";
import useDesktop from '../../store/useDesktop';
import useMovieModal from '../../store/useMovieModal';
import useNowMovie from '../../store/useNowMovie';

export default function Taskbar({ setStartMenu }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const { setDesktop } = useDesktop()
  const {setIsOpen } = useMovieModal()
  const dockIcons = [
    { icon: <FaWindows />, color: '#00A2ED', handle: setStartMenu },
    { icon: <IoDesktopSharp />, color: '#10B981', handle: setDesktop  },
    { icon: <FaCog />, color: '#4B5563' },
    { icon: <FaCalendarAlt />, color: '#F59E0B' },
    { icon: <FaChrome />, color: '#F44336' },
    { icon: <FaPlayCircle />, color: '#FF9900', handle: setIsOpen },
  ];

  return (
    <section className="h-13 fixed bottom-4 left-1/2 transform -translate-x-1/2 flex justify-center items-center bg-black/30 backdrop-blur-lg rounded-xl px-6 py-3 shadow-lg z-50">
      <div className="flex space-x-6">
        {dockIcons.map((item, index) => (
          <div key={index} onClick={() => {
            setActiveIndex(index)
            item.handle && item.handle(true)
          }} className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-150 ${activeIndex === index ? 'scale-90' : 'scale-100'} px-2 py-1`}>
            <TaskIcons icon={item.icon} color={item.color} size={28} />
            <span className="text-xs mt-1 text-white">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
