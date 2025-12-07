import { redirect } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

function AuthenticationPage() {
  return <AuthForm />;
}

export default AuthenticationPage;

export async function action({request, params}) {
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get('mode') || 'login';

  if (mode !== 'login' && mode !== 'signup') {
    return new Response(JSON.stringify({message: 'Invalid operation'}), {status: 422})
  }

  const data = await request.formData();
  const userData = {
    email: data.get('email'),
    password: data.get('password')
  }

  const response = await fetch('http://localhost:8080/'+mode, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(userData)
  });

  if (response.status === 401 || response.status === 422) {
    return response
  }

  if (!response.ok) {
    return new Response(JSON.stringify({message: 'User failed!'}), {status: 500})
  }

  const resData = await response.json();
  const token = resData.token;
  localStorage.setItem('token', token);

  return redirect('/');

}