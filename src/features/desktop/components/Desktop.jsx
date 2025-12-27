import React, { useEffect, useRef, useState } from 'react'
import Modal from 'react-modal'
import useDesktop from '../../store/useDesktop'
import Draggable from 'react-draggable'
import { BsFillFolderFill } from "react-icons/bs";
import { BiSolidMoviePlay } from 'react-icons/bi'
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import useMovieModal from '../../store/useMovieModal';
import useNowMovie from '../../store/useNowMovie';

function Desktop() {
    const { desktop, setDesktop } = useDesktop()
    const { setIsOpen } = useMovieModal()
    const { setNowMovie } = useNowMovie()

    const initialFolders = [
        {
            icon: <BsFillFolderFill color='purple' size={52} />,
            title: 'Movies',
            folders: [
                {
                    icon: <BiSolidMoviePlay color='grey' size={52} />,
                    title: 'Attack on Titans.mp4',
                    handle: () => {
                        setIsOpen(true)
                        setNowMovie({
                            id: 1,
                            title: 'Attack On Titans',
                            src: 'assets/movies/attack.mp4',
                            cover: 'assets/images/covers/AOT.PNG'
                        })
                    }
                },
                {
                    icon: <BiSolidMoviePlay color='cyan' size={52} />,
                    title: 'Frozen.mkv'
                }
            ]
        },
        {
            icon: <BsFillFolderFill color='yellowgreen' size={52} />,
            title: 'Applications',
            folders: [
                {
                    icon: <BsFillFolderFill color='pink' size={52} />,
                    title: 'Calculator',
                    folders: [
                        {
                            icon: <BsFillFolderFill color='black' size={52} />,
                            title: 'Assets',
                            folders: [

                            ]
                        }
                    ]
                }
            ]
        }
    ]

    const [displayFolders, setDisplayFolders] = useState(initialFolders)
    const [history, setHistory] = useState([])

    const [count, setCount] = useState(0)

    const changeDirectoryLeft = () => {
        const nowFolder = history[count - 1]
        setCount(count - 1)
        if (nowFolder) {
            setDisplayFolders(nowFolder.folders)
        }
        else {
            setDisplayFolders(initialFolders)
            setCount(0)
        }
    }
    const changeDirectoryRight = () => {
        const nowFolder = history[count + 1]
        if (nowFolder) {
            setDisplayFolders(nowFolder.folders)
        }
        setCount(count + 1)
    }


    useEffect(() => {
        console.log(history)
        console.log(count)
    }, [history, count])

    const node = useRef()
    return (
        <Modal
            isOpen={desktop}
            style={{
                content: {
                    backgroundColor: 'rgba(0,0,0,0)',
                    border: 'none',
                    overflow: 'hidden',
                    width: '100vw',
                    height: '100vh',
                    left: 0,
                    top: 0
                },
                overlay: {
                    backgroundColor: 'rgba(0,0,0,0)'
                }
            }}
        >
            <Draggable nodeRef={node} handle='.header'>
                <main className='bg-[#00000093] backdrop-blur-2xl h-130 rounded w-300  overflow-hidden' ref={node} >
                    <header className='h-1/16 bg-stone-900 flex justify-start header'>
                        <div className='flex gap-1 items-center ml-5'>
                            <div className='bg-red-500 rounded-full w-3 h-3' onClick={() => {
                                setDesktop(false)
                            }}></div>
                            <div className='bg-yellow-500 rounded-full w-3 h-3'></div>
                            <div className='bg-purple-500 rounded-full w-3 h-3'></div>
                        </div>
                    </header>
                    <div className='h-1/20 bg-[#2424249d] flex text-left items-center gap-2 p-2'>
                        <FaArrowAltCircleLeft className='hover:text-red-500 text-gray-500 cursor-pointer' onClick={() => {
                            changeDirectoryLeft()
                        }} />
                        <FaArrowAltCircleRight onClick={() => {
                            changeDirectoryRight()
                        }} className='hover:text-red-500 text-gray-500 cursor-pointer' />
                    </div>

                    <section className='h-14/16 flex'>
                        <div className='w-1/6 bg-[#30303021] h-full flex flex-col justify-start text-left p-4 text-gray-400 gap-4'>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Applications</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Games</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Homework</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Books</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Programming</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Music</h1>
                            <h1 className='hover:text-pink-900 hover:cursor-pointer'>Movies</h1>
                        </div>
                        <div className='w-5/6 h-full grid grid-cols-8 grid-rows-5 p-4 gap-2'>
                            {displayFolders.map((element) => (
                                <div className='text-stone-400 cursor-pointer hover:bg-[#ffffff5e] flex flex-col justify-center text-center items-center rounded-xl ' onDoubleClick={() => {
                                    if (element.folders) {
                                        setDisplayFolders(element.folders)
                                        setHistory([...history, element])
                                        setCount(history.length != 0 ? history.length - 1 : 0)
                                    }

                                    if (element.handle) {
                                        element.handle()
                                    }
                                }}>
                                    <h1 className='h-4/5'>
                                        {element.icon}
                                    </h1>
                                    <h2 className='h-1/5'>{element.title}</h2>
                                </div>
                            ))
                            }
                        </div>
                    </section>
                </main>
            </Draggable>
        </Modal>
    )
}

export default Desktop