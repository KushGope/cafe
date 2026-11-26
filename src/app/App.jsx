import { HashRouter } from "react-router-dom";

import { GoogleOAuthProvider } from "@react-oauth/google";
import AppRoutes from "./routes";
import AuthProvider from "../auth/AuthProvider";
import { CartProvider } from "../features/cart/CartProvider";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

const App = () => {
  return (
    <HashRouter>
      <GoogleOAuthProvider clientId={clientId}>
        <AuthProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </AuthProvider>
      </GoogleOAuthProvider>
    </HashRouter>
  );
};

export default App;
