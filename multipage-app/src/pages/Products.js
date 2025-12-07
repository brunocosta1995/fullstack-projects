import { Link, useNavigate } from "react-router";

const PRODUCTS = [
  { id: "p1", title: "Product 1" },
  { id: "p2", title: "Product 2" },
  { id: "p3", title: "Product 3" },
];

export default function Products() {
  const navigate = useNavigate();

  function navigateHandler() {
    navigate("/");
  }

  return (
    <>
      <h1>Products Page</h1>
      <ul>
        {PRODUCTS.map((item) => (
          <li key={item.id}>
            <Link to={item.id}>{item.title}</Link>
          </li>
        ))}
      </ul>
      <p>
        <button onClick={navigateHandler}>Go to Home Page</button>
      </p>
    </>
  );
}
