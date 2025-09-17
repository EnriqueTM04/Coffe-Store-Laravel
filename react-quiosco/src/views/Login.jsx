import React from 'react'
import { createRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Alerta from '../components/Alerta';
import {useAuth} from '../hooks/useAuth';

export default function Login() {

  const emailRef = createRef();
  const passwordRef = createRef();

  const [errores, setErrores] = useState([]);
  const { login } = useAuth({
    middleware: 'guest',
    url: '/'
  });

  const handleSubmit = async e => {
    e.preventDefault();

    const datos = { 
      email: emailRef.current.value,
      password: passwordRef.current.value,
    }

    login(datos, setErrores)
    
  }

  return (
    <>
      <h1 className='text-4xl font-bold'>Iniciar Sesión</h1>
      <p>Para realizar un pedido debes iniciar sesión:</p>

      <div className='bg-white shadow rounded-lg p-6 mt-10'>
        <form
          className='space-y-4'
          onSubmit={handleSubmit}
        >

          {errores ? errores.map(error => <Alerta key={error}>{error}</Alerta>) : null}

          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>
              Correo:
            </label>
            <input 
              type="email" 
              name="email"
              id="email"
              placeholder="Ingresa tu correo"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 focus:border-yellow-500"
              ref={emailRef}
            />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>
              Contraseña:
            </label>
            <input 
              type="password" 
              name="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 focus:border-yellow-500"
              ref={passwordRef}
            />
          </div>

          <input 
            type="submit" 
            value="Iniciar Sesión"
            className='bg-yellow-500 hover:bg-yellow-800 transition-colors cursor-pointer w-full p-3 text-white font-bold uppercase rounded'
          />
        </form>
      </div>

      <nav className='mt-5'>
        <Link to="/auth/register" className='text-yellow-500 hover:text-yellow-800 transition-colors'>¿No tienes una cuenta? Regístrate</Link>
      </nav>
    </>
  )
}
