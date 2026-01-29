import { useState } from 'react'

function MenuBar( {selected_logo}) {

  return (
    <div className='row' style={{backgroundColor: '#24478f'}}>
        <div className='col-md-2 pt-1'><a href="/" className='normal-link'>Home</a></div>
        <div className='col-md-4'></div>
        <div className='col-md-6 text-end py-1'>
          <span style={{border: '1px solid #595959', backgroundColor: (selected_logo == 'signup') ? '#133f6aff' : '#0066cc' , borderRight: '0px'}} className='px-2 py-1'><a href="/signup" className='normal-link'>Signup</a></span>
          <span style={{border: '1px solid #595959', backgroundColor: (selected_logo == 'login') ? '#133f6aff' : '#0066cc' }} className='px-2 py-1'><a href="/login" className='normal-link'>Login</a></span>
        </div>
    </div>
  )
}

export default MenuBar