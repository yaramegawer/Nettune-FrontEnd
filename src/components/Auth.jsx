import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user starts typing
  };

  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const errors = [];
    if (!minLength) errors.push("Password must be at least 8 characters");
    if (!hasLowercase)
      errors.push("Password must contain at least one lowercase letter");
    if (!hasUppercase)
      errors.push("Password must contain at least one uppercase letter");
    if (!hasSpecialChar)
      errors.push("Password must contain at least one special character");

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Client-side validation
    if (!isLogin) {
      const passwordErrors = validatePassword(formData.password);
      if (passwordErrors.length > 0) {
        setError(passwordErrors.join("\n"));
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
    }

    try {
      const endpoint = isLogin ? "/log_in" : "/sign_up";
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            username: formData.username,
            email: formData.email,
            password: formData.password,
            confirm_password: formData.confirmPassword,
          };

      // Use relative URL for development (will be proxied to localhost:3000)
      const requestUrl = `/api/user${endpoint}`;
      
      const requestOptions = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(body),
        credentials: 'include'  // Important for cookies/sessions
      };

      // Make the API request
      let response;
      try {
        response = await fetch(requestUrl.toString(), requestOptions);
        
        // Handle response
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const errorMessage = errorData.message || `Request failed with status ${response.status}`;
          throw new Error(errorMessage);
        }
      } catch (error) {
        console.error('Network error:', error);
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
          throw new Error('Unable to connect to the server. Please check your internet connection or try again later.');
        }
        throw error;
      }

      // Process successful response
      let responseData;
      const contentType = response.headers.get('content-type');
      
      // Handle JSON response
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        // Handle non-JSON response (like HTML error pages)
        const textResponse = await response.text();
        console.log('Non-JSON response:', textResponse);
        if (response.status === 401) {
          throw new Error('Invalid email or password. Please try again.');
        }
        throw new Error('Unexpected response from server');
      }

      // Handle successful response
      console.log('Authentication successful:', responseData);
      
      if (isLogin) {
        if (!responseData.token) {
          throw new Error("Authentication failed: No token received");
        }
        // Assuming your login function expects token and user data
        await login(responseData.token, responseData.user);
        navigate('/dashboard');
      } else {
        // For signup, switch to login form
        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        setError('Registration successful! Please log in.');
        setIsLogin(true);
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError(error.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ username: "", email: "", password: "", confirmPassword: "" });
    setError("");
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #0f0000 0%, #0a2628 50%, #0f0000 100%)",
      }}
    >
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="bg-gray-900 rounded-xl p-8 w-full max-w-md border border-gray-700">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-400">
              {isLogin ? "Sign in to your account" : "Join Nettune today"}
            </p>
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-600/30 rounded-lg p-4 mb-6">
              <div className="text-red-300 text-sm whitespace-pre-line">
                {error}
              </div>
              {error === "invalid credentials" && (
                <div className="mt-2 text-red-200 text-xs">
                  <p>
                    💡 Make sure you're using the correct email and password.
                  </p>
                  <p>
                    💡 If you don't have an account, switch to "Sign up" mode.
                  </p>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                  placeholder="Enter your username"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                placeholder="Enter your password (min 8 chars, uppercase, lowercase, special char)"
              />
            </div>

            {!isLogin && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                  placeholder="Confirm your password"
                />
                <div className="mt-2 text-xs text-gray-400">
                  <p>Password requirements:</p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>At least 8 characters</li>
                    <li>One uppercase letter (A-Z)</li>
                    <li>One lowercase letter (a-z)</li>
                    <li>One special character (!@#$%^&*)</li>
                  </ul>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {isLogin ? "Signing In..." : "Creating Account..."}
                </>
              ) : isLogin ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button
              type="button"
              onClick={toggleMode}
              className="text-purple-400 hover:text-purple-300 font-medium mt-1"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
