export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:3000";

export const ROLES = {
  DONOR: "donor",
  FOUNDATION: "foundation",
  ADMIN: "admin",
};

// utils/constants.js

export const DONATION_STATUS = [
  "available",
  "requested",
  "accepted",
  "delivered",
  "expired",
];

export const FOOD_CATEGORIES = [
  "Cooked Meals",
  "Bakery",
  "Fruits & Vegetables",
  "Packaged Food",
  "Beverages",
  "Dairy",
  "Other",
];

export const FOOD_TYPES = [
  {
    label: "Veg",
    value: "veg",
  },
  {
    label: "Non-Veg",
    value: "non-veg",
  },
];
