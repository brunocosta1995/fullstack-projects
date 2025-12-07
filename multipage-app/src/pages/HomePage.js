import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {

  const navigate = useNavigate();

  function navigationHandler() {
    navigate('/products');
  }

  return (
    <>
      <h1>Home Page</h1>
      <p>Go to <Link to='products'>my list of products</Link></p>
      <p>
        <button onClick={navigationHandler}>Products</button>
      </p>
    </>
  );
}
