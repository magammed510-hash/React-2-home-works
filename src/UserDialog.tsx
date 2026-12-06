import { useEffect, useState } from "react";
import { useDialog, useCount, useUserStore } from "./store";

export default function UserDialog() {
  const open = useDialog((state) => state.open);
  const user = useDialog((state) => state.user);
  const target = useDialog((state) => state.target);
  const closeDialog = useDialog((state) => state.closeDialog);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (open) {
      setName(user ? user.name : "");
      setImage(user ? user.avatar || user.foto || "" : "");
    }
  }, [open, user]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;

    if (target === "api") {
      const body = { name, avatar: image };
      if (user) {
        useCount.getState().editUser(user.id, body);
      } else {
        useCount.getState().addUser(body);
      }
    } else {
      const body = { name, foto: image };
      if (user) {
        useUserStore.getState().editUser(user.id, body);
      } else {
        useUserStore.getState().addUser(body);
      }
    }

    closeDialog();
  }

  return (
    <div className="dialog-bg" onClick={closeDialog}>
      <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog-title">{user ? "Edit User" : "Add User"}</h2>

        <form className="dialog-form" onSubmit={handleSubmit}>
          {image && <img className="dialog-foto" src={image} alt="" />}

          <input
            className="dialog-input"
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="dialog-input"
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <div className="dialog-btns">
            <button type="button" className="dialog-cancel" onClick={closeDialog}>
              Cancel
            </button>
            <button type="submit" className="dialog-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}