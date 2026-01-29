import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../Admin/Dashboard'
import AdminGuard from './AdminGuard'
import Company from '../Admin/Company'
import Sector from '../Admin/Sector'
import Industry from '../Admin/Industry'
import Notes from '../Admin/Notes'

function Admin() {

  return (
    <Routes>
      <Route element={<AdminGuard />}>
        <Route path='/admin/dashboard' element={<Dashboard></Dashboard>}></Route>
        <Route path='/admin/company' element={<Company></Company>}></Route>
        <Route path='/admin/sector' element={<Sector></Sector>}></Route>
        <Route path='/admin/industry' element={<Industry></Industry>}></Route>
        <Route path='/admin/notes' element={<Notes></Notes>}></Route>
      </Route>
    </Routes>
  )
}

export default Admin