import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useSWR from "swr";
import clienteAxios from "../config/axios";

export const useAuth = ({ middleware, url }) => {

    const navigate = useNavigate();
    const token = localStorage.getItem('AUTH_TOKEN');

    const { data: user, error, mutate } = useSWR('/api/user', () =>
        clienteAxios('/api/user', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res => res.data)
        .catch(err => {
            throw Error(error?.response?.data?.errors)
    }));

    const login = async (datos, setErrores) => {
        try {
            const { data } = await clienteAxios.post('/api/login', datos);
            localStorage.setItem('AUTH_TOKEN', data.token);
            setErrores([]);
            await mutate(); // Refresh user data where useSWR is used
        } catch (error) {
            console.log(error);
            setErrores(Object.values(error.response.data.errors));
        }
    }

    const registro = async (datos, setErrores) => {
        try {
            const { data } = await clienteAxios.post('/api/register', datos);
            localStorage.setItem('AUTH_TOKEN', data.token);
            setErrores([]);
            await mutate(); // Refresh user data where useSWR is used
        } catch (error) {
            console.log(Object.values(error.response.data.errors))
            setErrores(Object.values(error.response.data.errors));
        }
    }

    const logout = async () => {
       try {
         await clienteAxios.post('/api/logout', null, {
            headers: {
                Authorization: `Bearer ${token}`
            }
         });
         localStorage.removeItem('AUTH_TOKEN');
         await mutate(undefined); // Refresh user data where useSWR is used
       } catch (error) {
        throw Error(error?.response?.data?.errors)
       }
    }

    // console.log(user);
    console.log(error);

    useEffect(() => {
        if(middleware === 'guest' && url && user) {
            navigate(url)
        }
        if(middleware === 'auth' && user && user.admin) {
            navigate('/admin')
        }
        if(middleware === 'admin' && user && !user.admin) {
            navigate('/')
        }
        if (middleware === 'auth' && error && !user) {
            navigate('/auth/login')
        }
    }, [user, error]);

    return {
        login,
        registro,
        logout,
        user,
        error
    }
}