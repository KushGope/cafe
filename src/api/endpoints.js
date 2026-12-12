// export const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
export const API_BASE_URL = "https://cafe-udmy.onrender.com/api";

// Backend URL without /api
export const BACKEND_URL = API_BASE_URL.replace(/\/api\/?$/, "");

// Image URL configuration
export const getImageUrl = (imageUrl) => {
  if (!imageUrl) {
    return "https://placehold.co/800x600/f5eee8/8b4513?text=Flora+Cafe";
  }

  // Already an absolute URL
  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  const path = imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`;

  // Local development
  // if (import.meta.env.DEV) {
  //   return `http://localhost:8080${path}`;
  // }
  // // Production: Vite base URL (/cafe/)
  // const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  // return `${basePath}${path}`;

  return `${BACKEND_URL}${path}`;
};

export const API_ENDPOINTS = {
  // Admin
  // ADMIN_DASHBOARD: `${API_BASE_URL}/admin/dashboard`,

  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    GOOGLE_LOGIN: "/auth/login/google",
  },

  SHOP: {
    STATUS: "/shop/status",
    UPDATE_STATUS: "/admin/shop/status",
  },

  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    CUSTOMERS: "/admin/customers",
    ORDERS: "/admin/orders",
    UPLOAD_MENU_IMAGE: (id) => `/admin/${id}/image`,
  },

  ORDERS: {
    BASE: "/orders",
  },

  CUSTOMERS: {
    BASE: "/menu",
  },
};
