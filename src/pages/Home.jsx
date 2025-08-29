import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { authenticate, not_authenticate } from '../redux/slice';
import { useNavigate } from 'react-router-dom';


function Home() {
    const dispatch = useDispatch();
    const naviagte = useNavigate();
    const { isAuthenticated } = useSelector(state => state.loginReducer);

    const handleLogin = () => {

        dispatch(
            authenticate(true)
        )
    }

    const handleLogout = () => {
        
        dispatch(
            not_authenticate(false)
        )
    }

    const handleRedirect = () => {
        if(!isAuthenticated) {
            alert('You have to login first');
        }
        naviagte('/products')
    }

    return (
        <div>
            <p>Is user authenticated :- {isAuthenticated ? 'Yes' : 'No'}</p>

            <div justify={'center'} gap={5}>
                <button onClick={handleLogin}>Login</button>
                <button onClick={handleLogout}>Logout</button>
            </div>

            <br />

            <button onClick={handleRedirect}>Go to products page</button>
        </div>
    )
}

export default Home