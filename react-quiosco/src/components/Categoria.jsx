import React from 'react'
import useQuiosco from '../hooks/useQuiosco';

export default function Categoria({categoria}) {

  const { handleClickCategoria, categoriaActual } = useQuiosco();
  const { nombre, icono, id } = categoria;
    
  return (
    <button 
      className={`flex items-center gap-6 border-2 border-amber-400 rounded-xl w-full p-4 bg-white shadow-lg hover:bg-gradient-to-r hover:from-amber-400 hover:to-yellow-300 transition-all duration-300 cursor-pointer group ${categoriaActual.id === id ? 'bg-gradient-to-r from-amber-400 to-yellow-300' : ''}`}
      onClick={() => handleClickCategoria(id)}
      type="button"
    >
      <div className="bg-amber-100 rounded-full p-2 shadow-md group-hover:bg-white transition-colors duration-300">
        <img
          src={`/img/icono_${icono}.svg`}
          alt="Imagen Icono"
          className="w-8 h-8 object-contain"
        />
      </div>
      <p 
        className=" font-extrabold text-gray-800 group-hover:text-white transition-colors duration-300 truncate"
        type='button'
      >
        {nombre}
      </p>
    </button>
  )
}
