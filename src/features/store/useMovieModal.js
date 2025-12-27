
import { create } from 'zustand'

const useMovieModal = create((set) => ({
    isOpen: false,
    setIsOpen: (currentValue) => set((state) => ({isOpen: currentValue}))
}))

export default useMovieModal

