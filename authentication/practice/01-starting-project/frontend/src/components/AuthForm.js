import { useState } from "react";
import { Form, Link, useSearchParams, useActionData } from "react-router-dom";

import classes from "./AuthForm.module.css";

function AuthForm() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isLogin = searchParams.get("mode") === "login";
  const dataAction = useActionData();

  return (
    <>
      <Form method="post" className={classes.form}>
        {dataAction && dataAction.errors && (
          <ul>
            {Object.values(dataAction.errors).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <h1>{isLogin ? "Log in" : "Create a new user"}</h1>
        <p>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required />
        </p>
        <p>
          <label htmlFor="image">Password</label>
          <input id="password" type="password" name="password" required />
        </p>
        <div className={classes.actions}>
          <Link to={`?mode=${isLogin ? "signup" : "login"}`}>
            {isLogin ? "Create new user" : "Login"}
          </Link>
          <button>{isLogin ? "Login" : "Save"}</button>
        </div>
      </Form>
    </>
  );
}

export default AuthForm;
