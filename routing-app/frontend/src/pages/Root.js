import { Outlet, useNavigation } from "react-router";
import MainNavigation from "../components/MainNavigation";

export default function Root() {
  // const navigation = useNavigation();

  return (
    <>
      <MainNavigation />
      <main>
        {/* {navigation.state === "loading" ? <p>Loading...</p> : <Outlet />} */}
        <Outlet/>
      </main>

    </>
  );
}
