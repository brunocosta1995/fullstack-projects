import {redirect} from 'react-router-dom';

export function tokenLoader() {
    const token = localStorage.getItem('token');

    return token;
}