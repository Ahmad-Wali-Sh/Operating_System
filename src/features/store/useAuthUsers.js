import { create } from 'zustand'

const users = [
    {
        id: 1,
        username: 'Taha',
        position: 'Admin',
        password: 'admin1234',
        profile_pic: 'assets/images/users/taha.jpg'
    }, 
    {
        id: 2, 
        username: 'Emad',
        position: 'Manager',
        password: '8',
        profile_pic: 'assets/images/users/emad.jpg'
    }, 
    {
        id: 3,
        username: 'Rohollah',
        position: 'Boss',
        password: '12',
        profile_pic: 'assets/images/users/rohollah.jpg'
    }
]
const useAuthUsers = create((set) => ({
    users: users,
    setUsers: (currentValue) => set((state) => ({users: currentValue}))
}))

export default useAuthUsers