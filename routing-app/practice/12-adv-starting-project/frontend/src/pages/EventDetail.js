import { Await, redirect, useRouteLoaderData } from "react-router";
import EventItem from "../components/EventItem";
import EventsList from "../components/EventsList";
import { Suspense } from "react";

export default function EventDetailPage() {
  const { event, events } = useRouteLoaderData("event-detail");

  return (
    <>
      <Suspense fallback={<p>Loading event...</p>}>
        <Await resolve={event}>
          {(loadedEvent) => <EventItem event={loadedEvent} />}
        </Await>
      </Suspense>
      <Suspense fallback={<p>Loading all the events...</p>}>
        <Await resolve={events}>
          {(loadedEvents) => <EventsList events={loadedEvents} />}
        </Await>
      </Suspense>
    </>
  );
}

async function loadEvent(id) {
  const response = await fetch("http://localhost:8080/events/" + id);

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "Could not fetch the event data" }),
      { status: 500 }
    );
  } else {
    // return response;
    const resData = await response.json();
    return resData.event;
  }
}

async function loadEvents() {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "Could not load all the events" }),
      { status: 500 }
    );
  } else {
    const result = await response.json();
    return result.events;
  }
}

export async function loader({ params, request }) {
  const id = params.eventId;
  console.log(loadEvent(id));

  return {
    event: await loadEvent(id),
    events: await loadEvents(),
  };
}

export async function action({ request, params }) {
  const id = params.eventId;
  const method = request.method;

  const response = await fetch("http://localhost:8080/events/" + id, {
    method: method,
  });

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "Could not delete the event" }),
      { status: 500 }
    );
  }

  return redirect("/events");
}
