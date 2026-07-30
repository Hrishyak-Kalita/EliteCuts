export const createServiceModel = (data = {}) => ({
  name: "",

  description: "",

  duration: 0,

  price: 0,

  image: "",

  active: true,

  createdAt: null,

  updatedAt: null,

  ...data,
});