import React from 'react'
import useQuiosco from '../hooks/useQuiosco'
import ResumenProducto from './ResumenProducto';
import { formatearDinero } from '../helpers';

export default function Resumen() {

  const { pedido, total, handleSubmitNuevaOrden } = useQuiosco();

  const comprobarPedido = () => pedido.length === 0;

  const handleSubmit = e => {
    e.preventDefault();

    handleSubmitNuevaOrden();
  }

  return (
    <aside className='md:w-72 h-screen bg-white p-5 overflow-y-scroll'>
      <h2 className='text-2xl font-bold'>Resumen</h2>
      <p className='mt-2'>Aquí se mostrará un resumen de los productos seleccionados.</p>

      <div className='py-10'>
        {pedido.length === 0 ? (
          <p className='text-center'>No hay productos en el pedido</p>
        ) : (
          pedido.map(producto => (
            <ResumenProducto
              key={producto.id}
              producto={producto}
            />
          ))
        )}      
      </div>

      <p className='text-xl mt-10'>
        Total a pagar: <span className='font-bold'>
          {formatearDinero(total)}
        </span>
      </p>

      <form 
        className='w-full'
        onSubmit={handleSubmit}
      >
        <div className='mt-5'>
          <input 
            type="submit" 
            value="Confirmar Pedido" 
            className={`${comprobarPedido() ? 'bg-gray-300 cursor-not-allowed' : 'bg-amber-700 hover:bg-amber-900'} w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors rounded-full`}
            disabled={comprobarPedido()}
          />
        </div>
      </form>

    </aside>
  )
}
