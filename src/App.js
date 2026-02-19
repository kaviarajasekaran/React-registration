import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration successful!");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>User Registration Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
        <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
        <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
        <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
        <Input label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Optional" />

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>

      <div style={styles.output}>
        <h3>Entered User Information:</h3>
        <Info label="First Name" value={formData.firstName} />
        <Info label="Last Name" value={formData.lastName} />
        <Info label="Email" value={formData.email} />
        <Info label="Phone" value={formData.phone} />
      </div>
    </div>
  );
}

// Reusable Input component with label
const Input = ({ label, name, type = "text", value, onChange, required, placeholder }) => (
  <div style={styles.inputGroup}>
    <label htmlFor={name} style={styles.label}>
      {label}
      {required && <span style={{ color: "red" }}> *</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      style={styles.input}
    />
  </div>
);

// Display label and value nicely
const Info = ({ label, value }) => (
  <p>
    <b>{label}:</b> {value || "-"}
  </p>
);

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: 450,
    margin: "30px auto",
    padding: 20,
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  heading: {
    textAlign: "center",
    marginBottom: 25,
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  inputGroup: {
    marginBottom: 15,
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: 6,
    fontWeight: "600",
    color: "#444",
  },
  input: {
    padding: "10px 12px",
    fontSize: 16,
    borderRadius: 4,
    border: "1.5px solid #ccc",
    outline: "none",
    transition: "border-color 0.3s",
  },
  button: {
    padding: "12px",
    marginTop: 10,
    fontSize: 18,
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 4px 10px rgba(0,123,255,0.3)",
  },
  output: {
    marginTop: 35,
    paddingTop: 20,
    borderTop: "2px solid #eee",
    color: "#555",
    fontSize: 16,
  },
};

export default App;
