import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can call your API to login
    console.log("Login Submitted:", formData);
    alert("Login successful!");
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center mt-5">
      <div className="row w-100 justify-content-center">
        <div className="col-md-4">
          <div
            className="card shadow-lg p-4 rounded-4">
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
                {/* loading spinner  */}
                <div className="d-flex justify-content-center align-center py-3">
                <div className="spinner-border spinner-border-sm text-success" role="status">
                <span className="visually-hidden">Loading...</span>
                </div>

                </div>

              <button type="submit" className="btn btn-primary w-100 mb-3">
                Login
              </button>
            </form>

            <p className="text-center">
              Don't have an account?{" "}
              <a href="#" className="text-primary">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
