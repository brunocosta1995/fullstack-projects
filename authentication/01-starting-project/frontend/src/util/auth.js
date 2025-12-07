import { redirect } from "react-router-dom";

export function getTimeDuration() {
    const expiration = localStorage.getItem('expiration');
    const expirationTime = new Date(expiration);
    const now = new Date();
    const duration = expirationTime.getTime() - now.getTime();
    return duration;
}

export function getAuthToken() {
    const expirationTime = getTimeDuration();
    const token = localStorage.getItem('token');

    if (!token) {
        return null;
    }

    if (expirationTime < 0) {
        return 'EXPIRED';
    }

    return token;
}

export function tokenLoader() {
    return getAuthToken();
}

export function checkAuthToken() {
    const token = getAuthToken();

    if (!token) {
        return redirect('/auth')
    }

    return null
}