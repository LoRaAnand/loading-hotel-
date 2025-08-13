import React, { useState } from "react";

const ForgotPasswordModal = ({ onClose }) => {
  const [identifier, setIdentifier] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = () => {
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    const updatedUsers = users.map((user) =>
      user.identifier === identifier ? { ...user, password: newPassword } : user
    );

    const isUpdated = users.some((user) => user.identifier === identifier);

    if (isUpdated) {
      localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
      alert("Password reset successfully!");
      onClose();
    } else {
      alert("User not found. Please register first.");
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Reset Password</h3>
        <input
          type="text"
          placeholder="Email or Phone"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleReset} style={styles.button}>Reset Password</button>
        <button onClick={onClose} style={styles.cancel}>Cancel</button>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)", display: "flex",
    justifyContent: "center", alignItems: "center",
    zIndex: 999,
  },
  modal: {
    backgroundColor: "white", padding: "30px",
    borderRadius: "10px", textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },
  input: {
    padding: "10px", width: "250px", fontSize: "16px",
    marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px", backgroundColor: "#28a745",
    color: "white", border: "none", borderRadius: "5px",
    marginRight: "10px", cursor: "pointer",
  },
  cancel: {
    padding: "10px 20px", backgroundColor: "#dc3545",
    color: "white", border: "none", borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ForgotPasswordModal;
