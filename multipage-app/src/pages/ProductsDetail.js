import { useParams, NavLink } from "react-router";
import classes from "../components/MainNavigation.module.css";

export default function ProductDetailPage() {
  const params = useParams();

  return (
    <>
      <h1>Product Detail Page</h1>
      <h2>{params.productId}</h2>
      <ul>
        <li className={classes.list}>
          <NavLink
            to=".."
            relative="path"
            className={({ isActive }) =>
              isActive ? classes.active : undefined
            }
          >
            Go back to Products
          </NavLink>
        </li>
      </ul>
    </>
  );
}
