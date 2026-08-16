import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <div className="card">
        <h1>Welcome 👋</h1>

        <p>
          You have successfully logged into your account.
        </p>

        <div className="buttons">
          <Link to="/profile">
            <button>Profile</button>
          </Link>

          <Link to="/settings">
            <button>Settings</button>
          </Link>

          <Link to="/">
            <button className="logout">Logout</button>
          </Link>
        </div>
      </div>
    </div>
  );
}