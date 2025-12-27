import { create } from 'zustand'

const useUser = create((set) => ({
    user: {},
    setUser: (currentValue) => set((state) => ({user: currentValue}))
}))

export default useUser