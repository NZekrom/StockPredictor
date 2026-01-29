import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../Main/Dashboard'
import Login from '../Main/Login'
import Signup from '../Main/Signup'

function Base() {

  return (
    <Routes>
        <Route path='/' element={<Dashboard></Dashboard>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
    </Routes>
  )
}

export default Base