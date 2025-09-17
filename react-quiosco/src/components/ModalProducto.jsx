import React from 'react'
import { useState, useEffect } from 'react'
import { formatearDinero }  from '../helpers';
import useQuiosco from '../hooks/useQuiosco'

export default function ModalProducto() {

    const { producto, handleClickModal, handleAgregarPedido, pedido } = useQuiosco();
    const [cantidad, setCantidad] = useState(1);
    const [edicion, setEdicion] = useState(false);

    useEffect(() => {
        if(pedido.some(pedidoState => pedidoState.id === producto.id)) {
            const productoEdicion = pedido.filter(pedidoState => pedidoState.id === producto.id)[0]

            setCantidad(productoEdicion.cantidad)
            setEdicion(true);
        }
    }, [pedido]);

  return (
    <div className='md:flex gap-10 p-5 items-center'>
        <div className='md:w-1/3'>
            <img 
                src={`/img/${producto.imagen}.jpg`} 
                alt={`Imagen de ${producto.nombre}`} 
                className='w-full h-auto rounded-lg shadow-lg'
            />
        </div>

        <div className='md:w-2/3'>
            <div className='flex justify-end'>
                <button 
                    type='button'
                    className='text-red-500 hover:text-red-700 transition-colors duration-300 cursor-pointer'
                    onClick={handleClickModal}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-11">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                </button>
            </div>

            <h1 className='text-2xl font-bold mt-5'>{producto.nombre}</h1>
            <p className='mt-2 text-amber-500 font-black text-2xl'>
                {formatearDinero(producto.precio)}
            </p>

            <div className='flex gap-4 mt-5'>
                <button
                    type='button'
                    className='bg-gray-200 p-2 rounded-md hover:bg-gray-300 transition-colors duration-300'
                    onClick={() => {
                        if (cantidad <= 1) return;
                        setCantidad(Math.max(1, cantidad - 1))
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                    </svg>

                </button>
                <p className='text-gray-700 font-bold text-lg'>
                    Cantidad: <input type="number" min="1" value={cantidad} onChange={e => {
                        if (e.target.value < 1 || e.target.value === '') {
                            setCantidad(1);
                            return;
                        }
                        if (e.target.value > 10) {
                            setCantidad(10);
                            return;
                        }
                        setCantidad(Number(e.target.value))
                    }} className='border p-1 rounded-md border-gray-300' />
                </p>

                <button
                    type='button'
                    className='bg-gray-200 p-2 rounded-md hover:bg-gray-300 transition-colors duration-300'
                    onClick={() => {
                        if (cantidad >= 10) return;
                        setCantidad(Math.min(10, cantidad + 1))
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                    </svg>
                </button>
            </div>

            <button
                type='button'
                className='bg-amber-600 text-white px-5 py-2 rounded-lg mt-5 hover:bg-amber-700 transition-colors duration-300 uppercase font-bold cursor-pointer'
                onClick={() => {
                    handleAgregarPedido({ ...producto, cantidad });
                    handleClickModal();
                }}
            >
                {edicion ? 'Guardar Cambios' : 'Añadir al Pedido'}
            </button>
        </div>
    </div>
  )
}
