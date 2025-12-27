import { create } from 'zustand'

const useNowMovie = create((set) => ({
    nowMovie: {},
    setNowMovie: (currentValue) => set((state) => ({nowMovie: currentValue}))
}))

export default useNowMovie