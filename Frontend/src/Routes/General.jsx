import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Watchlist from '../General/WatchList'
import Company from '../General/Company'
import History from '../General/History'
import CompanyDetails from '../General/CompanyDetails'
import GeneralGuard from './GeneralGuard'

function General() {

  return (
    <Routes>
      <Route element={<GeneralGuard />}>
        <Route path='/watchlist' element={<Watchlist></Watchlist>}></Route>
        <Route path='/company' element={<Company></Company>}></Route>
        <Route path='/company/details/:company_id' element={<CompanyDetails></CompanyDetails>}></Route>
        <Route path='/history' element={<History></History>}></Route>
      </Route>
    </Routes>
  )
}

export default General