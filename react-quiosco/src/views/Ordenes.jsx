import React from 'react'
import useSWR from 'swr'
import clienteAxios from '../config/axios'
import useQuiosco from '../hooks/useQuiosco';

export default function Ordenes() {

  const { handleClickCompletarOrden } = useQuiosco();

  const token = localStorage.getItem('AUTH_TOKEN');
  const fetcher = () => clienteAxios('/api/pedidos', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(res => res.data);

  const {data, error, isLoading} = useSWR('/api/pedidos', fetcher, { refreshInterval: 1000 });
  
  if (isLoading) return <p>Cargando...</p>
  
  return (
    <div className='p-8 bg-gray-50 min-h-screen'>
      <h1 className='text-4xl font-black text-gray-800 mb-2'>Órdenes</h1>
      <p className='text-gray-600 mb-8'>Administra las órdenes desde aquí</p>

      <div className='grid gap-6 grid-cols-1 lg:grid-cols-2'>
        {data.data?.length ? (
          data.data.map(orden => (
            <div key={orden.id} className='bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500'>
              <div className='flex justify-between items-start mb-4'>
                <div>
                  <p className='text-2xl font-bold text-gray-800'>Orden #{orden.id}</p>
                  <p className='text-gray-600'>Cliente: <span className='font-semibold text-gray-800'>{orden.user.name}</span></p>
                </div>
                <p className='text-2xl font-bold text-green-600'>${orden.total}</p>
              </div>
              
              <div className='border-t pt-4'>
                <h3 className='font-bold text-gray-700 mb-3'>Productos:</h3>
                <div className='space-y-2'>
                  {orden.productos.map(producto => (
                    <div key={producto.id} className='flex justify-between text-gray-700 bg-gray-50 p-3 rounded'>
                      <p className='font-medium'>{producto.nombre} x {producto.pivot.cantidad}</p>
                      <p className='font-semibold text-blue-600'>${producto.precio * producto.pivot.cantidad}</p>
                    </div>
                  ))}
                  
                </div>
              </div>
              <button 
              onClick={() => handleClickCompletarOrden(orden.id)}
              className='cursor-pointer mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors'>
                Completar Orden
              </button>
            </div>
          ))
        ) : (
          <div className='bg-white rounded-lg shadow p-8 text-center'>
            <p className='text-gray-500 text-lg'>No hay órdenes pendientes</p>
          </div>
        )}
      </div>
    </div>
  )
}
