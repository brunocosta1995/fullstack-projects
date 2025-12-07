import {
  Link,
  redirect,
  useNavigate,
  useNavigation,
  useParams,
  useSubmit,
} from "react-router-dom";

import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchEvent, updateEvent, queryClient } from "../../util/http.js";
// import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";

export default function EditEvent() {
  const navigate = useNavigate();

  const { state } = useNavigation();

  const submit = useSubmit();

  const params = useParams();

  const { data, isError, error } = useQuery({
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
    staleTime: 10000
  });

  /*const { mutate } = useMutation({
    mutationFn: updateEvent,
    onMutate: async (data) => {
      const currentEvent = data.event;
      const previousEvent = queryClient.getQueryData(["events", params.id]);
      await queryClient.cancelQueries({ queryKey: ["events", params.id] });
      queryClient.setQueryData(["events", params.id], currentEvent);

      return { previousEvent };
    },
    onError: (data, error, context) => {
      queryClient.setQueryData(["events", params.id], context.previousEvent);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["events", params.id] });
    },
  });*/

  function handleSubmit(formData) {
    submit(formData, { method: "PUT" });

    // mutate({ id: params.id, event: formData });
    // navigate("../");
  }

  function handleClose() {
    navigate("../");
  }

  let content;

  /*if (isPending) {
    content = (
      <div className="center">
        <LoadingIndicator />
      </div>
    );
  }*/

  if (isError) {
    content = (
      <>
        <ErrorBlock
          title="Error on loading the evente"
          message={
            error.info?.message ||
            "Error on loading the event. Try again later."
          }
        />
        <div className="form-actions">
          <Link className="button" to="..">
            Ok
          </Link>
        </div>
      </>
    );
  }

  if (data) {
    content = (
      <EventForm inputData={data} onSubmit={handleSubmit}>
        {state === "submitting" ? (
          <p>Sending data...</p>
        ) : (
          <>
            <Link to="../" className="button-text">
              Cancel
            </Link>
            <button type="submit" className="button">
              Update
            </button>
          </>
        )}
      </EventForm>
    );
  }

  return <Modal onClose={handleClose}>{content}</Modal>;
}

export function loader({ params }) {
  return queryClient.fetchQuery({
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
  });
}

export async function action({ request, params }) {
  const formData = await request.formData();
  const eventData = Object.fromEntries(formData);
  await updateEvent({ id: params.id, event: eventData });
  await queryClient.invalidateQueries({ queryKey: ["events"] });
  return redirect("../");
}
