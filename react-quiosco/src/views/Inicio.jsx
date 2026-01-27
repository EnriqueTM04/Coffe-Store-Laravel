import React from 'react'
import useSWR from 'swr';
import Producto from '../components/Producto';
import useQuiosco from '../hooks/useQuiosco';
import clienteAxios from '../config/axios';

export default function Inicio() {

  const { categoriaActual } = useQuiosco();

  // consulta SWR
  const fetcher = () => {
    return clienteAxios('/api/productos', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('AUTH_TOKEN')}`
      }
    }).then(respuesta => respuesta.data)
  }
  const { data, error, isLoading } = useSWR('/api/productos', fetcher, {
    refreshInterval: 1000 * 10 // Actualiza cada 10 segundos
  });

  if (isLoading) return <p className='text-2xl'>Cargando...</p>

  const productos = data.data.filter(producto => producto.categoria_id == categoriaActual.id)

  return (
    <>
      <h1 className='text-4xl font-black'>{categoriaActual.nombre}</h1>
      <p className='mt-5'>Elige tu producto favorito</p>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10'>
        {productos.map(producto => (
          <Producto
            key={producto.imagen}
            producto={producto}
            botonAgregar={true}
          />
        ))}
      </div>
    </>
  )
}
