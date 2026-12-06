import { useEffect } from "react";
import { useUserStore, useDialog } from "./store";

export default function Home() {
  const users = useUserStore((state) => state.users);
  const getUsers = useUserStore((state) => state.getUsers);
  const deleteUser = useUserStore((state) => state.deleteUser);
  const openAdd = useDialog((state) => state.openAdd);
  const openEdit = useDialog((state) => state.openEdit);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  return (
    <div className="home-page">
      <h1 className="home-title">My Users</h1>

      <div className="top-bar">
        <button className="add-btn" onClick={() => openAdd("local")}>
          + Add User
        </button>
      </div>

      <div className="home-box">
        {users.map((user) => (
          <div className="home-card" key={user.id}>
            <img className="home-foto" src={user.foto} alt={user.name} />

            <div className="home-info">
              <h2 className="home-name">{user.name}</h2>

              <div className="home-btns">
                <button className="edit-btn" onClick={() => openEdit(user, "local")}>
                  Edit
                </button>
                <button className="home-delete" onClick={() => deleteUser(user.id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}