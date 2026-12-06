import { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { useCount, useDialog, deleteUser } from "./store";
import Home from "./home";
import UserDialog from "./UserDialog";

export default function App() {
  return (
    <div
      className="App"
      style={{ fontFamily: "sans-serif", padding: "20px" }}
    >
      <nav
        style={{
          padding: "10px",
          background: "#f0f0f0",
          marginBottom: "20px",
          borderRadius: "5px",
        }}
      >
        <Link to="/" style={{ marginRight: "20px" }}>
          MockAPI Users
        </Link>

        <Link to="/home">My Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/home" element={<Home />} />
      </Routes>

      <UserDialog />
    </div>
  );
}

function AppContent() {
  const users = useCount((state) => state.users);
  const getUsers = useCount((state) => state.getUsers);
  const openAdd = useDialog((state) => state.openAdd);
  const openEdit = useDialog((state) => state.openEdit);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  return (
    <div>
      <div className="top-bar">
        <button className="add-btn" onClick={() => openAdd("api")}>
          + Add User
        </button>
      </div>

      <div className="moc-box">
        {users.map((elem) => (
          <div key={elem.id} className="moc-div">
            <img src={elem.avatar} className="moc-foto" alt="" />
            <p><b>Name:</b> {elem.name}</p>

            <div className="moc-btns">
              <button onClick={() => openEdit(elem, "api")}>Edit</button>
              <button onClick={() => deleteUser(elem.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}