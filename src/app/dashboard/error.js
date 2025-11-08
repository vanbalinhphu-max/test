"use client";

import styles from "./error.module.css";

const DashboardError = ({ error, reset }) => {
  return (
    <div>
      <h2>Some thing went wrong!!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
};

export default DashboardError;
