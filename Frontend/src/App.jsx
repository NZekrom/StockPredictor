import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BaseRoutes from './Routes/Base'
import AdminRoutes from './Routes/Admin'
import GeneralRoutes from './Routes/General'

function App() {

  return (
    <div>
      <BaseRoutes></BaseRoutes>
      <AdminRoutes></AdminRoutes>
      <GeneralRoutes></GeneralRoutes>
    </div>
  )
}

export default App