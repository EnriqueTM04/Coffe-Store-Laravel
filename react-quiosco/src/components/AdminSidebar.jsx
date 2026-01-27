import React from 'react'
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

export default function AdminSidebar() {
  const { logout } = useAuth({ middleware: 'auth' });

  return (
    <aside className='md-w-72 h-screen'>
        <div className='p-4'>
            <img src="/img/logo.svg" alt="Admin Panel Logo" className='w-40' />
        </div>

        <nav className='flex flex-col p-4'>
            <Link 
              to="/admin/productos" 
              className="block py-2 px-4 text-gray-700 hover:bg-gray-200"
            >
              Productos
            </Link>

            <Link 
              to="/admin" 
              className="block py-2 px-4 text-gray-700 hover:bg-gray-200"
            >
              Ordenes
            </Link>

            <div className="p-4 md:p-6 border-t border-gray-100">
                <button
                className="w-full py-2 md:py-3 px-3 md:px-4 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:from-red-600 hover:to-pink-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer"
                type="button"
                onClick={logout}
                >
                Cancelar orden
                </button>
            </div>
        </nav>
    </aside>
  )
}
