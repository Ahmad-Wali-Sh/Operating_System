import React from 'react'
import { FaCalculator, FaCalendar, FaCode, FaCog, FaComment, FaTasks } from 'react-icons/fa'
import Modal from 'react-modal'
import useUser from '../../store/useUser'

function StartMenu({startMenu, setStartMenu}) {

    const { user } = useUser()

  return (
    <Modal 
            isOpen={startMenu} 
            onRequestClose={() => {
                setStartMenu(false)
            }}
            style={{
                content: {
                    position: 'fixed',
                    width: '500px',
                    height: '500px',
                    top: 'auto',
                    bottom: '4.5rem',
                    left: '25rem',
                    backgroundColor: 'rgba(20,20,20, 0.4)',
                    backdropFilter: 'blur(5px)',
                    border: 'none',
                    boxShadow: '1px 1px 10px 1px black',
                    transition: '2s',
                    padding: '0'
                },
                overlay: {
                    backgroundColor: 'rgba(0,0,0,0)',
                    height: '100vh'
                }
            }}
        >
            <main className='h-full p-4 flex'>
                <section className='w-full  h-full'>
                    <div className='h-5/6 flex flex-col text-[#c6c6c6] p-1 gap-1'>
                        <div className='h-1/10 bg-[#0000004d] rounded-xl hover:bg-[#f2f2f264] text-white flex items-center text-center p-1'>
                            <div className='w-2/10 flex justify-center'>
                                <FaCog color='grey' />
                            </div>
                            <div>Settings</div>
                        </div>
                        <div className='h-1/10 bg-[#00000047] rounded-xl hover:bg-[#f2f2f264] text-white flex items-center text-center p-1'>
                            <div className='w-2/10 justify-center flex'>
                                <FaTasks color='white'/>
                            </div>
                            <div>Task Manager</div>
                        </div>
                        <div className='h-1/10 bg-[#00000047] rounded-xl hover:bg-[#f2f2f264] text-white flex items-center text-center p-1'>
                            <div className='w-2/10 justify-center flex'>
                                <FaComment color='white'/>
                            </div>
                            <div>Control Panel</div>
                        </div>
                    
                    </div>
                    <div className='h-1/6 text-white backdrop-blur-3xl rounded-xl p-2 flex gap-2'>
                        <div className='w-3/10 aspect-square h-full p-1'>
                            <img className='w-full aspect-square rounded-full object-fill' src={user.profile_pic}/>
                        </div>
                        <div className='w-7/10 h-full flex flex-col justify-center'>
                                <h2 className='text-xl'>{user.username}</h2>
                                <h2 className='text-sm text-gray-500'>{user.position}</h2>
                        </div>
                    </div>
                </section>
                <section  className='w-full h-full grid grid-cols-2 grid-rows-4 gap-1 p-1 text-white'>
                    <div className='bg-[#00000051] hover:bg-[#ffffff42] aspect-square p-1 m-1'>
                        <section className='h-5/6 flex justify-center items-center'>
                            <FaCode color='blue' size={32}/>
                        </section>
                        <section>VS Code</section>
                    </div>
                    <div className='bg-[#00000051] hover:bg-[#ffffff42] aspect-square p-1 m-1'>
                        <section className='h-5/6 flex justify-center items-center'>
                            <FaCalculator color='orange' size={32}/>
                        </section>
                        <section>Calculator</section>
                    </div>
                    <div className='bg-[#00000051] hover:bg-[#ffffff42] aspect-square p-1 m-1'>
                        <section className='h-5/6 flex justify-center items-center'>
                            <FaCalendar color='lightgreen' size={32}/>
                        </section>
                        <section>Calendar</section>
                    </div>
                </section>
            </main>
        </Modal>
  )
}

export default StartMenu