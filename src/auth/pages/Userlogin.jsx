import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthFormLayout";
import useAuth from "../useAuth";
import { GoogleLogin } from "@react-oauth/google";

function UserLogin() {
  const navigate = useNavigate();
  const { login, googleLogin, loading, googleLoading } = useAuth(); // or useContext(AuthContext)
  const isAuthenticating = loading || googleLoading;
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });
  const [showMobilePopup, setShowMobilePopup] = useState(false);
  const [googleIdToken, setGoogleIdToken] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [mobileError, setMobileError] = useState("");

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const phoneValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, phone: phoneValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { phone, password } = formData;

    if (!phone || !password) {
      setError("Please enter your phone number and password.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    try {
      await login(phone, password);
      navigate("/menu", { replace: true });
    } catch (err) {
      setError(
        err.message || "Unable to connect to the server. Please try again.",
      );
    }
  };

  const handleGoogleLogin = async (response) => {
    setError("");

    try {
      const result = await googleLogin(response.credential);

      if (result.requiresMobileNumber) {
        setGoogleIdToken(response.credential);
        setShowMobilePopup(true);
        return;
      }

      if (result.requiresExistingLogin) {
        setError(
          result.message || "Please log in using your existing account.",
        );
        return;
      }

      if (result.success && result.token && result.user) {
        navigate("/menu", { replace: true });
      }
    } catch (error) {
      setError(error.message || "Google login failed. Please try again.");
    }
  };

  const handleMobileSubmit = async (e) => {
    e.preventDefault();
    setMobileError("");

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setMobileError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    try {
      const result = await googleLogin(googleIdToken, mobileNumber);

      if (result.success && result.token && result.user) {
        setShowMobilePopup(false);
        navigate("/menu", { replace: true });
        return;
      }

      setMobileError(
        result.message || "Registration failed. Please try again.",
      );
    } catch (error) {
      setMobileError(error.message || "Unable to complete registration.");
    }
  };

  return (
    <AuthLayout
      title="User Login"
      subtitle="Welcome back! Please login to your account."
      imageText={{
        badge: "Welcome to",
        description:
          "Discover delicious food, explore our menu, order your favourites and enjoy beautiful moments with Flora Cafe.",
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* PHONE NUMBER */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength={10}
            inputMode="numeric"
            placeholder="Enter 10-digit mobile number"
            autoComplete="username"
            disabled={isAuthenticating}
            required
            className="w-full rounded-xl border border-border bg-background px-4 py-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        {/* PASSWORD */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-foreground"
            >
              Password
            </label>

            <button
              type="button"
              className="text-xs font-medium text-primary hover:text-foreground"
              onClick={() =>
                alert("Please contact support to reset your password.")
              }
            >
              Forgot Password?
            </button>
          </div>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={isAuthenticating}
              required
              className="w-full rounded-xl border border-border bg-background px-4 py-4 pr-16 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-primary"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        {/* ERROR MESSAGE */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-error/10 px-4 py-3 text-sm text-error"
          >
            {error}
          </p>
        )}
        {/* LOGIN BUTTON */}
        <button
          type="submit"
          disabled={isAuthenticating}
          className="w-full rounded-xl bg-foreground py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-primary-hover hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isAuthenticating ? "Logging in..." : "Login"}
        </button>
        {/* SIGNUP LINK */}
        <p className="pt-2 text-center text-sm text-text-muted">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      </form>

      {/* GOOGLE SIGN IN */}
      {/* GOOGLE SIGN IN */}
      <div className="mt-7 w-full space-y-5">
        {/* Divider */}
        <div className="flex items-center">
          <div className="h-px flex-1 bg-border" />

          {/* <span className="shrink-0 text-xs font-semibold tracking-widest text-text-muted">
            OR CONTINUE WITH
          </span> */}

          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Google Button */}
        <div className="flex w-full justify-center">
          {googleLoading ? (
            <div className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-muted shadow-sm">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Signing in with Google...
            </div>
          ) : (
            <div className="flex w-full justify-center">
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() =>
                  setError("Google authentication failed. Please try again.")
                }
                theme="outline"
                size="large"
                text="continue_with"
                shape="pill"
                width="350"
                logo_alignment="center"
              />
            </div>
          )}
        </div>

        {/* Supporting Text
        <p className="mt-3 text-center text-xs leading-relaxed text-text-muted">
          Securely sign in with your Google account.
        </p> */}
      </div>

      {showMobilePopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/50 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-border bg-background p-6 shadow-[0_12px_40px_rgba(53,37,29,0.15)] sm:p-8">
            {/* Decorative Top Accent */}
            <div className="absolute left-0 top-0 h-1.5 w-full bg-primary" />

            {/* HEADER */}
            <div className="mb-7 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-border-muted bg-primary-soft text-2xl">
                📱
              </div>

              <h2 className="font-flowmery text-2xl text-primary sm:text-3xl">
                Almost There!
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                This will help us finish setting up your account.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleMobileSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => {
                    setMobileNumber(
                      e.target.value.replace(/\D/g, "").slice(0, 10),
                    );
                    setMobileError("");
                  }}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  disabled={googleLoading}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-4 text-sm text-foreground 
                  placeholder:text-text-muted/70 outline-none transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
                />

                {mobileError && (
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-error">
                    <span>⚠</span>
                    {mobileError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={googleLoading}
                className="w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-md shadow-primary/15 transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {googleLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Please wait...
                  </span>
                ) : (
                  "Continue"
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-border pt-4">
              <p className="mt-4 text-center text-xs leading-relaxed text-text-muted">
                Your mobile number will be used to complete your account
                registration.
              </p>
            </div>
          </div>

          {/* Botanical Decorative Element */}
          <div className="pointer-events-none absolute -bottom-8 -right-5 text-6xl text-botanical/10">
            ❀
          </div>
        </div>
      )}
    </AuthLayout>
  );
}

export default UserLogin;
