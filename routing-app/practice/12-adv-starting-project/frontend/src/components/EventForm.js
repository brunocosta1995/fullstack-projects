import {
  Form,
  redirect,
  useNavigate,
  useActionData,
  useNavigation,
} from "react-router";

import classes from "./EventForm.module.css";

function EventForm({ method, event }) {
  const navigate = useNavigate();
  const dataAction = useActionData();
  const navigation = useNavigation();

  const submitting = navigation.state === "submitting";

  function cancelHandler() {
    navigate("..");
  }

  return (
    <Form method={method} className={classes.form}>
      {dataAction && dataAction.errors && (
        <ul>
          <li
            style={{ textAlign: "center", color: "lightcoral" }}
            key={dataAction.message}
          >
            {dataAction.message}
          </li>
          {Object.values(dataAction.errors).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <p>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          required
          defaultValue={event ? event.title : ""}
        />
      </p>
      <p>
        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="url"
          name="image"
          required
          defaultValue={event ? event.image : ""}
        />
      </p>
      <p>
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          name="date"
          required
          defaultValue={event ? event.date : ""}
        />
      </p>
      <p>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          required
          defaultValue={event ? event.description : ""}
        />
      </p>
      <div className={classes.actions}>
        <button disabled={submitting} type="button" onClick={cancelHandler}>
          Cancel
        </button>
        <button disabled={submitting}>
          {submitting ? "Submitting..." : "Save"}
        </button>
      </div>
    </Form>
  );
}

export default EventForm;

export async function action({ request, params }) {
  const data = await request.formData();
  const method = request.method;
  const eventData = {
    title: data.get("title"),
    date: data.get("date"),
    image: data.get("image"),
    description: data.get("description"),
  };
  const id = params.eventId;
  let url = "http://localhost:8080/events";

  if (method === "PATCH") {
    url = "http://localhost:8080/events/" + id;
  }

  const response = await fetch(url, {
    method: method,
    body: JSON.stringify(eventData),
    headers: { "Content-Type": "application/json" },
  });

  /*PARA VALIDAR INPUTS DO USUÁRIO O STATUS 422 DEVE SER RETORNADO ANTES DOS OUTROS ERROS
  STATUS === 422 é apontado no backend como os erros de invalidação dos dados do input implementado
  */

  if (response.status === 422) {
    return response;
  }

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "Could not save the event" }),
      { status: 500 }
    );
  }

  return redirect("/events");
}
