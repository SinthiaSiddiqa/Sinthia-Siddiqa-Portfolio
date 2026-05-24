import React from 'react'
import { Outlet } from "react-router-dom"
import Header from '../Navbar/Navbar'

import ThemeProvider from '../ThemeProvider/ThemeProvider'

function Layout() {
  return (
    <ThemeProvider>
      <Header/>
      <Outlet/>
  
    </ThemeProvider>
  )
}

export default Layout
