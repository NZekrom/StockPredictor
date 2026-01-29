import { useState, useEffect } from 'react'
import axios from "axios";
import MenuBar from './MenuBar';

let baseUrl = import.meta.env.VITE_PY_URL

function Dashboard() {

  return (
      <MenuBar selected_logo="dashboard">
        xyz
      </MenuBar>
  )
}

export default Dashboard