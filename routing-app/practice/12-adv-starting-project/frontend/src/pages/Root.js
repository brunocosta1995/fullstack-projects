import { Outlet } from "react-router";
import MainNavigation from "../components/MainNavigation";

export default function RootPage() {
  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
      </main>
    </>
  );
}
