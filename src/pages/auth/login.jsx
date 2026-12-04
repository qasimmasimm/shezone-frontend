import { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (remainingTime <= 0) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingTime]);

  const handleLogin = async (formData) => {
    if (remainingTime > 0) return;

    setServerError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          setRemainingTime(60);
          reset();
          setServerError("Too many login attempts. Please try again later.");
          return;
        }

        setServerError(data.message || "Incorrect email or password.");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      setUser(data.admin);
      navigate("/admin");
    } catch (error) {
      console.error("Login error:", error);
      setServerError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-sm border-0 p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold">Welcome Back</h2>
          <p className="text-muted mb-0">Sign in to continue to your account</p>
        </div>

        <form onSubmit={handleSubmit(handleLogin)}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>

            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            {errors.email && (
              <small className="text-danger">{errors.email.message}</small>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>

            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />

            {errors.password && (
              <small className="text-danger">{errors.password.message}</small>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 py-2 fw-semibold"
            disabled={loading || remainingTime > 0}
          >
            {loading
              ? "Logging in..."
              : remainingTime > 0
                ? `Try again in ${remainingTime}s`
                : "Login"}
          </button>

          {serverError && (
            <div className="text-center mt-3 ">
              <small className="text-danger">{serverError}</small>
            </div>
          )}

          {remainingTime > 0 && (
            <div className="text-center mt-2">
              <small className="text-muted">
                You can try again in{" "}
                <span className="fw-semibold text-dark">
                  00:{String(remainingTime).padStart(2, "0")}
                </span>
              </small>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
