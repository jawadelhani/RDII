import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import Header from "../components/Header";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <>
      <Header />
        <h1>Oops</h1>
        <div>
            {isRouteErrorResponse(error)
            ? "This page does not exist."
            : "An unexpected error occurred"}
        </div>
    </>
  );
};

export default ErrorPage;
