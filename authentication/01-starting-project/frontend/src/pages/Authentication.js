import { redirect } from "react-router-dom";
import AuthForm from "../components/AuthForm";

function AuthenticationPage() {
  return <AuthForm />;
}

export default AuthenticationPage;

export async function action({request}) {
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get('mode') || 'login';

  if (mode !== 'signup' && mode !== 'login') {
    throw new Response(JSON.stringify({message: 'Invalid operation'}), {status: 422})
  }

  const formData = await request.formData();
  const userData = {
    email: formData.get('email'),
    password: formData.get('password')
  }

  const response = await fetch('http://localhost:8080/'+mode, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  });

  if (response.status === 422 || response.status === 401) {
    return response;
  }

  if (!response.ok) {
    throw new Response(JSON.stringify({message: 'Invalid user'}), {status: 500})
  }

  const resData = await response.json();
  const token = resData.token;
  localStorage.setItem('token', token);

  const expirationTime = new Date();
  expirationTime.setHours(expirationTime.getHours() + 1);
  localStorage.setItem('expiration', expirationTime.toISOString());


  return redirect('/')
  
}
