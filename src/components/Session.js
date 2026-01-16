import { getSession } from "../api";
import { useParams } from "react-router-dom";

export default function Session() {
  // In App.js, <NavLink to={session.id}> changes URL to /categories/:catId/:sessionId
  // React Router matches URL to nested route: sessionId
  // < Session /> is rendered inside the < Outlet /> of < Category />
  // useParams() gets sessionId from the URL to display correct data
  // Therefore, NavLink sets URL dynamically while useParams() reads URL dynamically
  const { catId, sessionId } = useParams();
  const { name, desc, speaker } = getSession({ catId, sessionId });

  return (
    <>
      <h3>{name}</h3>
      <p>{desc}</p>

      <h4>{speaker.name}</h4>
      <span>
        {speaker.title} at {speaker.org}
      </span>
      <p>{speaker.bio}</p>
    </>
  );
}
