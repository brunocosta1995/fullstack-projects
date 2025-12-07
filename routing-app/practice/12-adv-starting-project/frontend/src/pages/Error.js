import { useRouteError } from "react-router";
import PageContent from "../components/PageContent";
import MainNavigation from "../components/MainNavigation";

export default function ErrorPage() {
  const error = useRouteError();

  let message = "Error occurred";

  if (error.status === 500) {
    message = JSON.parse(error.data).message;
  }
  if (error.status === 404) {
    message = "Could not find the data fetched";
  }

  return (
    <>
      <MainNavigation />
      <PageContent title="An error occurred!">
        <p>{message}</p>
      </PageContent>
    </>
  );
}
