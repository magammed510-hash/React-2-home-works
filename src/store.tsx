import { create } from "zustand";
import axios from "axios";

const API = "https://6ab43676217e43658831ade8.mockapi.io/users";

export const useDialog = create<any>((set) => ({
  open: false,
  user: null,
  target: "api",

  openAdd: (target) => {
    set({ open: true, user: null, target });
  },

  openEdit: (user, target) => {
    set({ open: true, user, target });
  },

  closeDialog: () => {
    set({ open: false, user: null });
  },
}));

export const useUserStore = create<any>((set, get) => ({
  users: [],

  getUsers: () => {
    if (get().users.length > 0) return;
    set({
      users: [
        {
          id: 1,
          name: "Li",
          foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhFz0LM4JHcpDDsHN3YcOXFdcHqx75n3JHK6BizOUhYiASi8Udkqph8qrj&s=10",
        },
        {
          id: 2,
          name: "Minato",
          foto: "https://wallpapers.com/images/featured/minato-pictures-a41cy5olkpa80fya.jpg",
        },
      ],
    });
  },

  addUser: (user) => {
    set((state) => ({
      users: [...state.users, { id: Date.now(), ...user }],
    }));
  },

  editUser: (id, user) => {
    set((state) => ({
      users: state.users.map((elem) =>
        elem.id === id ? { ...elem, ...user } : elem
      ),
    }));
  },

  deleteUser: (id) => {
    set((state) => ({
      users: state.users.filter((elem) => elem.id !== id),
    }));
  },
}));

export const useCount = create<any>((set) => ({
  users: [],

  getUsers: async () => {
    try {
      const { data } = await axios.get(API);
      set({ users: data });
    } catch (error) {
      console.error("Get Error:", error);
    }
  },

  addUser: async (user) => {
    try {
      const { data } = await axios.post(API, user);
      set((state) => ({ users: [...state.users, data] }));
    } catch (error) {
      console.error("Add Error:", error);
    }
  },

  editUser: async (id, user) => {
    try {
      const { data } = await axios.put(`${API}/${id}`, user);
      set((state) => ({
        users: state.users.map((elem) =>
          String(elem.id) === String(id) ? data : elem
        ),
      }));
    } catch (error) {
      console.error("Edit Error:", error);
    }
  },
}));

export const deleteUser = async (id) => {
  try {
    await axios.delete(`${API}/${id}`);

    useCount.setState((state) => ({
      users: state.users.filter((user) => String(user.id) !== String(id)),
    }));
  } catch (error) {
    console.error("Delete Error:", error);
  }
};