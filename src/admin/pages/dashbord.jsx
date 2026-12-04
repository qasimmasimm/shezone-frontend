import { useContext } from "react";
import { UserContext } from "../../context/UserContext.jsx";

export default function Dashboard() {
  const { user, logout } = useContext(UserContext);
  return (
    <>
      <div className="container">
        <h1>Dashboard</h1>
        <button onClick={logout}>logout</button>
      </div>
    </>
  );
}
