import React from 'react'
import { formatearDinero } from '../helpers';
import useQuiosco from '../hooks/useQuiosco';

export default function Producto({ producto, botonAgregar = false, botonDisponible = false }) {

    const { nombre, imagen, precio } = producto;
    const { handleClickModal, handleSetProducto, handleClickProductoAgotado } = useQuiosco();

  return (
    <div className='border p-4 shadow-md rounded-lg bg-white hover:scale-105 transition-transform duration-300'>
      <div className="relative flex justify-center items-center">
        {/* Imagen principal */}
        <img 
          src={`/img/${imagen}.jpg`} 
          alt={`Imagen de ${nombre}`} 
          className='h-64 object-cover rounded-md mb-4 shadow-lg transition-transform transform z-10'
        />
        {/* Reflejo izquierdo */}
        <img
          src={`/img/${imagen}.jpg`}
          alt=""
          aria-hidden="true"
          className="absolute left-0 h-64 object-cover rounded-md mb-4 opacity-30 blur-sm scale-x-[-1] z-0"
          style={{ width: '40%', filter: 'blur(4px)' }}
        />
        {/* Reflejo derecho */}
        <img
          src={`/img/${imagen}.jpg`}
          alt=""
          aria-hidden="true"
          className="absolute right-0 h-64 object-cover rounded-md mb-4 opacity-30 blur-sm z-0"
          style={{ width: '40%', filter: 'blur(4px)' }}
        />
      </div>
      <div className='text-center p-5'>
        <h2 className='font-bold text-lg'>{nombre}</h2>
        <p className='mt-2 text-amber-600 font-black text-2xl'>{formatearDinero(precio)}</p>
        {botonAgregar && (
        <button 
          type='button'
          className='mt-4 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300 cursor-pointer'
          onClick={() => {
            handleSetProducto(producto);
            handleClickModal();
          }}
        >
          Agregar al carrito
        </button>
        )}
        {botonDisponible && (
        <button 
          type='button'
          className='mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300 cursor-pointer'
          onClick={() => {
            handleClickProductoAgotado(producto.id);
          }}
        >
          Producto Agotado
        </button>
        )}
      </div>
    </div>
  )
}
