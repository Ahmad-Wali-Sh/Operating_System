import React from 'react'
import { Route, Routes } from 'react-router'
import LoginPage from '../auth/pages/LoginPage'
import Home from '../home/pages/Home'
import ProtectedRoute from './ProtectedRoute'

function OperatingRoutes() {
  return (
    <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route path='/login' element={<LoginPage />}/>
        <Route path='/home' element={<ProtectedRoute element={<Home />}/>}/>
    </Routes>
  )
}

export default OperatingRoutes