import { createBrowserRouter, RouterProvider } from "react-router";

import HomePage from "./pages/Home";
import EventsPage, { loader as loaderEvents } from "./pages/Events";
import EditEventPage from "./pages/EditEvent";
import ErrorPage from "./pages/Error";
import EventDetailPage, {
  loader as loaderEventDetail,
  action as actionDeleteEvent,
} from "./pages/EventDetail";
import NewEventPage from "./pages/NewEvent";
import Root from "./pages/Root";
import RootEvents from "./pages/RootEvents";
import NewsletterPage, {action as newsletterAction} from './pages/Newsletter';
import { action as actionManipulateEvent } from "./components/EventForm";

const routerDefinitions = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "/events",
        element: <RootEvents />,
        children: [
          {
            index: true,
            element: <EventsPage />,
            loader: loaderEvents,
          },
          {
            path: ":eventId",
            id: "event-detail",
            loader: loaderEventDetail,
            children: [
              {
                index: true,
                element: <EventDetailPage />,
                action: actionDeleteEvent,
              },
              {
                path: "edit",
                element: <EditEventPage />,
                action: actionManipulateEvent,
              },
            ],
          },
          {
            path: "new",
            element: <NewEventPage />,
            action: actionManipulateEvent,
          },
        ],
      },
      {
        path: 'newsletter',
        element: <NewsletterPage />,
        action: newsletterAction,
      }
    ],
  },
]);

function App() {
  return <RouterProvider router={routerDefinitions} />;
}

export default App;
