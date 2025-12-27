import React, { useRef, useState } from 'react'
import Draggable from 'react-draggable'
import Modal from 'react-modal'
import ApplicationsHeader from '../../shared/components/ApplicationsHeader'
import { FaAnglesLeft, FaAnglesRight, FaVideo } from "react-icons/fa6";
import { FaPlay,FaPause } from "react-icons/fa";
import ReactPlayer from 'react-player'
import useMovieModal from '../../store/useMovieModal';
import useNowMovie from '../../store/useNowMovie';

function MoviePlayer() {
    const trailers = [
        {
            id: 1,
            title: 'Attack On Titans',
            src: 'assets/movies/attack.mp4',
            cover: 'assets/images/covers/AOT.PNG'
        }, 
        {
            id: 2,
            title: 'Pursuit of Happyness',
            src: 'assets/movies/persu.mp4',
            cover:''
        }, 
        {
            id: 3,
            title: 'Pirates of Carabiean',
            src: 'assets/movies/pirat.mp4',
            cover: ''
        }
    ]

    const [movies, setMovies] = useState(trailers)
    const {nowMovie, setNowMovie} = useNowMovie()



    const { isOpen, setIsOpen } = useMovieModal()

    const [playing, setPlaying] = useState(true)
    const elementRef = useRef(null)
    return (
        <>
            <Modal
                isOpen={isOpen}
                onRequestClose={() => setIsOpen(false)}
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
                <Draggable nodeRef={elementRef}>
                <main className='h-11/12 w-11/12' ref={elementRef}>
                    <ApplicationsHeader onClose={() => {
                        setIsOpen(false)
                    }} />
                    <section className='w-full h-full flex shadow-xl shadow-stone-950 '>
                        <div className='backdrop-blur-2xl w-10/12'>
                            <div className='h-18/20 flex justify-center items-center'>
                                {nowMovie.src ? <ReactPlayer src={nowMovie.src} playing={playing} style={{
                                    objectFit:'fill',
                                    width:'100%',
                                    height: '100%'
                                }}/> : <FaVideo color='white' size={64}/>}
                            </div>
                            <div className=' h-2/20 flex justify-center items-center'>
                                <section className=' w-2/12 h-3/4 flex p-2 justify-between items-center'>
                                    <div className='text-2xl bg-[#8b8b8b38] hover:bg-[#8b8b8b99] rounded-full p-2'>
                                        <FaAnglesLeft color='white' />
                                    </div>
                                    <div onClick={() => {
                                        setPlaying(!playing)
                                    }} className='text-2xl bg-[#8b8b8b38] hover:bg-[#8b8b8b99] rounded-full p-2'>
                                       {playing ? <FaPause color='white' /> : <FaPlay color='white'/>}
                                    </div>
                                    <div className='text-2xl bg-[#8b8b8b38] hover:bg-[#8b8b8b99] rounded-full p-2'>
                                        <FaAnglesRight color='white'/>
                                    </div>
                                </section>
                            </div>
                        </div>
                        <div className='backdrop-blur-2xl bg-[#00000050] w-2/12 overflow-auto gap-2 p-2'>
                           {movies.map((movie) => (
                            <div onClick={() => {
                                setNowMovie(movie)
                            }} className={`flex flex-col justify-center p-1 items-center rounded-xl overflow-hidden mt-2 ${nowMovie?.id == movie.id ? 'outline-purple-600 outline-2' : ''}`}>
                                <ReactPlayer  src={movie.src}   style={{
                                    width: '100%',
                                    height: '100%'
                                }}
                                />
                                <h1 className='text-sm text-white'>{movie.title}</h1>
                            </div>
                           ))}
                           
                        </div>
                    </section>
                </main>
                </Draggable>
            </Modal>
        </>
    )
}

export default MoviePlayer