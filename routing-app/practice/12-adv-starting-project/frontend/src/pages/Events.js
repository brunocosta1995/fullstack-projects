import { useLoaderData } from "react-router";
import EventsList from "../components/EventsList";

export default function EventsPage() {
  const data = useLoaderData();

  return (
    <>
      <EventsList events={data.events} />
    </>
  );
}

export async function loader() {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
   throw new Response(
      JSON.stringify({ message: "Could not fetch the events" }),
      { status: 500 }
    );
  } else {
    return response;
  }
}
