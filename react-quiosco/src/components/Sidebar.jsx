import React from 'react'
import useQuiosco from '../hooks/useQuiosco';
import Categoria from './Categoria';
import { useAuth } from '../hooks/useAuth';

export default function Sidebar() {

  const { categorias } = useQuiosco();
  const { logout, user } = useAuth({ middleware: 'auth' });

  return (
    <aside className="w-full md:w-80 bg-white shadow-lg rounded-xl flex flex-col min-h-screen">
      <div className="p-4 md:p-6 flex items-center justify-center border-b border-gray-100">
        <img
          className="w-24 h-24 md:w-32 md:h-32 object-contain"
          src="img/logo.svg"
          alt="Logo imagen"
        />
      </div>

      <div className="p-4 md:p-6 border-b border-gray-100">
        <h2 className="text-lg font-semibold">Bienvenido, {user?.name}</h2>
      </div>

      <nav className="flex-1 mt-4 md:mt-8 px-2 md:px-4 space-y-2 md:space-y-3">
        {categorias.map((categoria) => (
          <Categoria
            key={categoria.id}
            categoria={categoria}
          />
        ))}
      </nav>

      <div className="p-4 md:p-6 border-t border-gray-100">
        <button
          className="w-full py-2 md:py-3 px-3 md:px-4 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:from-red-600 hover:to-pink-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer"
          type="button"
          onClick={logout}
        >
          Cancelar orden
        </button>
      </div>
    </aside>
  )
}
