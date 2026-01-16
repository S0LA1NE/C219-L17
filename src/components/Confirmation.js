import { useLocation } from "react-router-dom";

export default function Confirmation() {
  // useLocation() => location => location.state => fname, email
  // retrieve fname and email from state, or use empty object if state is undefined / no user input
  const { state } = useLocation();
  const { fname, email } = state || {};

  return (
    <div className="container">
      <h1>Welcome</h1>
      {fname && email ? (
        <>
          <p>Congrats, {fname}! You're now registered.</p>
          <p>
            We've sent more details to <strong>{email}</strong>
          </p>
        </>
      ) : (
        <p>Please complete the registration form.</p>
      )}
    </div>
  );
}
