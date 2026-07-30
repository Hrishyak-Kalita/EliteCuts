import { ROLES } from "../constants/roles";

export const createUserModel = (data = {}) => ({
  uid: "",

  name: "",

  email: "",

  phone: "",

  photoURL: "",

  role: ROLES.USER,

  active: true,

  createdAt: null,

  updatedAt: null,

  ...data,
});