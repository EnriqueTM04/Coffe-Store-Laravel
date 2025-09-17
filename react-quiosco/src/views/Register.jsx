import React from 'react'
import { createRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Alerta from '../components/Alerta';
import { useAuth } from '../hooks/useAuth';

export default function Register() {

  const nameRef = createRef();
  const emailRef = createRef();
  const passwordRef = createRef();
  const passwordConfirmationRef = createRef();

  const [errores, setErrores] = useState([]);
  const { registro } = useAuth({middleware: 'guest', url: '/'});

  const handleSubmit = async e => {
    e.preventDefault();

    const datos = { 
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      password_confirmation: passwordConfirmationRef.current.value
    }

    registro(datos, setErrores)
  }

  return (
    <>
      <h1 className='text-4xl font-bold'>Crea tu cuenta</h1>
      <p>Completa los siguientes campos para registrarte:</p>

      <div className='bg-white shadow rounded-lg p-6 mt-10'>
        <form
          className='space-y-4'
          onSubmit={handleSubmit}
        >

          {errores ? errores.map(error => <Alerta key={error}>{error}</Alerta>) : null}

          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='name'>
              Nombre:
            </label>
            <input 
              type="text" 
              name="name"
              id="name"
              placeholder="Ingresa tu nombre"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 focus:border-yellow-500"
              ref={nameRef}
            />
          </div>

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

          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password_confirmation'>
              Repetir Contraseña:
            </label>
            <input 
              type="password" 
              name="password_confirmation"
              id="password_confirmation"
              placeholder="Ingresa tu contraseña"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 focus:border-yellow-500"
              ref={passwordConfirmationRef}
            />
          </div>

          <input 
            type="submit" 
            value="Crear Cuenta"
            className='bg-yellow-500 hover:bg-yellow-800 transition-colors cursor-pointer w-full p-3 text-white font-bold uppercase rounded'
          />
        </form>
      </div>

      <nav className='mt-5'>
        <Link to="/auth/login" className='text-yellow-500 hover:text-yellow-800 transition-colors'>¿Ya tienes una cuenta? Inicia sesión</Link>
      </nav>
    </>
  )
}
