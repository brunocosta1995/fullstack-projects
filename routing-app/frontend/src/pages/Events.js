import { Await, useLoaderData } from "react-router";

import EventsList from "../components/EventsList";
import { Suspense } from "react";

function EventsPage() {
  const { events } = useLoaderData();
  // if (data.isError) {
  //   return <p>{data.message}</p>;
  // }

  return (
    <Suspense
      fallback={<p style={{ textAlign: "center" }}>Loading Events...</p>}
    >
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}

export default EventsPage;

async function loaderEvents() {
  const response = await fetch("http://localhost:8080/events");
  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "Could not fetch the data!" }),
      { status: 500 }
    );
    // return {
    //   isError: true, message: 'Could not fetch the data!'
    // }
  } else {
    // return response;
    const resData = await response.json();
    return resData.events;
  }
}

export async function loader() {
  return {
    events: loaderEvents(),
  };
}

/*
async function loadedEvents() {
  
}

export async function loader() {
  return {
    events: loadedEvents(),
  };
}
*/
