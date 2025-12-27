import { create } from 'zustand'

const useDesktop = create((set) => ({
    desktop: false,
    setDesktop: (currentValue) => set((state) => ({desktop: currentValue})),
}))

export default useDesktop