import React from 'react'
import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <main className='max-w-4xl mx-auto mt-10 md:mt-28 flex flex-col md:flex-row items-center'>
      <img 
        src="../img/logo.svg" 
        alt="Logo" 
        className='mx-auto my-10 w-96'
      />

      <div className='p-10 w-full'>
        <Outlet />
      </div>
    </main>
  )
}
