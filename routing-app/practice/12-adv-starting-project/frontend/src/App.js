import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/Home";
import EventsPage, { loader as eventsLoader } from "./pages/Events";
import EventDetailPage, {
  loader as eventDetailLoader, action as deleteEventAction
} from "./pages/EventDetail";
import NewEventPage from "./pages/NewEvent";
import EditEventPage from "./pages/EditEvent";
import RootPage from "./pages/Root";
import EventsRootPage from "./pages/EventsRoot";
import ErrorPage from "./pages/Error";
import { action as formEventAction } from "./components/EventForm";
import NewsletterPage, {action as newsletterAction} from './pages/Newsletter'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootPage />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <HomePage /> },
        {
          path: "events",
          element: <EventsRootPage />,
          children: [
            {
              index: true,
              element: <EventsPage />,
              loader: eventsLoader,
            },
            {
              path: ":eventId",
              id: "event-detail",
              loader: eventDetailLoader,
              children: [
                {
                  index: true,
                  element: <EventDetailPage />,
                  action: deleteEventAction
                },
                {
                  path: "edit",
                  element: <EditEventPage />,
                  action: formEventAction,
                },
              ],
            },
            { path: "new", element: <NewEventPage />, action: formEventAction },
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

  return <RouterProvider router={router} />;
}

export default App;
