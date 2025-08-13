// src/components/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!emailOrPhone || !password) {
      alert("Please provide both Email/Phone and Password");
      return;
    }

    // Store user data in localStorage (mock backend)
    const existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const newUser = { identifier: emailOrPhone, password };
    existingUsers.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

    alert("Registration successful. You can now login.");
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>Create Account</h2>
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
        <button onClick={handleRegister} style={styles.button}>
          Register
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundImage: `url("https://png.pngtree.com/background/20250421/original/pngtree-the-red-telephone-box-a-kiosk-for-public-is-familiar-sight-picture-image_15649352.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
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
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
  },
};

export default Register;
