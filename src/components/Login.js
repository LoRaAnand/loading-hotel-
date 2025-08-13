import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ForgotPasswordModal from "./ForgotPassword";

const Login = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const matchedUser = users.find(
      (user) => user.identifier === emailOrPhone && user.password === password
    );

    if (matchedUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
      navigate("/home");
    } else {
      alert("Invalid credentials or user not found. Please register if you haven't.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>Login</h2>
        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Email or Phone"
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>
        <button onClick={handleLogin} style={styles.button}>Login</button>
        <p style={styles.registerText}>Not registered? <a href="/register">Register here</a></p>
        <p
          style={{ marginTop: "10px", cursor: "pointer", color: "blue" }}
          onClick={() => setShowForgotModal(true)}
        >
          Forgot Password?
        </p>
      </div>
      {showForgotModal && (
        <ForgotPasswordModal onClose={() => setShowForgotModal(false)} />
      )}
    </div>
  );
};

const styles = {
  page: {
    backgroundImage: `url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "40px",
    borderRadius: "10px",
    textAlign: "center",
    fontFamily: "Arial",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "10px",
  },
  input: {
    padding: "10px",
    width: "250px",
    fontSize: "16px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
  },
  registerText: {
    marginTop: "10px",
    fontSize: "14px",
  },
};

export default Login;
