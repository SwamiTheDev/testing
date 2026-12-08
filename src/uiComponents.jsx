import React, { useState } from "react";

function UIValidation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("India");
  const [skills, setSkills] = useState([]);

  const isFormValid = name && email && password;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setShowError(true);
      setShowSuccess(false);
      return;
    }

    setShowError(false);
    setShowSuccess(true);
  };

  const handleSkill = (skill) => {
    setSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((item) => item !== skill)
        : [...prev, skill],
    );
  };

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "30px auto",
        padding: "25px",
        border: "1px solid #ccc",
        borderRadius: "12px",
        fontFamily: "Arial",
        color: "#222",
      }}
      className="box"
    >
      <h1 data-testid="heading">UI Testing Practice</h1>

      <p data-testid="description">Practice Playwright UI Validation</p>

      <hr />

      {/* 1. INPUT FIELD VALIDATION */}
      <h2>Input Fields</h2>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        data-testid="name-input"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "10px",
          margin: "8px 0",
        }}
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        data-testid="email-input"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "10px",
          margin: "8px 0",
        }}
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        data-testid="password-input"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "10px",
          margin: "8px 0",
        }}
      />

      {/* 2. ATTRIBUTE VALIDATION */}
      <h2>Attribute Testing</h2>

      <input
        data-testid="readonly-input"
        type="text"
        value="Read Only Value"
        readOnly
        title="This field is read only"
        style={{ padding: "10px", width: "100%" }}
      />

      {/* 3. BUTTON ENABLE / DISABLE */}
      <h2>Button Testing</h2>

      <button data-testid="disabled-button" disabled>
        Disabled Button
      </button>

      <button
        data-testid="enabled-button"
        disabled={!isFormValid}
        style={{ marginLeft: "10px" }}
      >
        Enabled Button
      </button>

      {/* 4. TEXT VALIDATION */}
      <h2>Text Testing</h2>

      <p data-testid="welcome-text">Welcome to Playwright Testing</p>

      <p data-testid="partial-text">Automation Testing with JavaScript</p>

      {/* 5. VISIBILITY AND HIDDEN STATE */}
      <h2>Visibility Testing</h2>

      <button
        data-testid="toggle-button"
        onClick={() => setShowDetails(!showDetails)}
      >
        Toggle Details
      </button>

      {showDetails && (
        <p data-testid="details-message">This is a visible details message.</p>
      )}

      <p
        data-testid="error-message"
        style={{
          display: showError ? "block" : "none",
          color: "red",
        }}
      >
        Please enter a valid email address.
      </p>

      <p
        data-testid="success-message"
        style={{
          display: showSuccess ? "block" : "none",
          color: "green",
        }}
      >
        Registration Successful!
      </p>

      {/* 6. FORM SUBMISSION */}
      <h2>Form Testing</h2>

      <form onSubmit={handleSubmit}>
        <button data-testid="submit-button" type="submit">
          Submit Form
        </button>
      </form>

      {/* 7. DROPDOWN */}
      <h2>Dropdown Testing</h2>

      <label htmlFor="country">Select Country</label>

      <select
        id="country"
        data-testid="country-dropdown"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      >
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="UK">UK</option>
      </select>

      {/* 8. RADIO BUTTON */}
      <h2>Radio Button Testing</h2>

      {["Male", "Female", "Other"].map((item) => (
        <label key={item} style={{ marginRight: "15px" }}>
          <input
            type="radio"
            name="gender"
            value={item}
            data-testid={`gender-${item.toLowerCase()}`}
            checked={gender === item}
            onChange={(e) => setGender(e.target.value)}
          />
          {item}
        </label>
      ))}

      {/* 9. CHECKBOX */}
      <h2>Checkbox Testing</h2>

      {["JavaScript", "Playwright", "Selenium"].map((skill) => (
        <label key={skill} style={{ display: "block" }}>
          <input
            type="checkbox"
            value={skill}
            data-testid={`skill-${skill.toLowerCase()}`}
            checked={skills.includes(skill)}
            onChange={() => handleSkill(skill)}
          />
          {skill}
        </label>
      ))}

      {/* 10. CSS VALIDATION */}
      <h2>CSS Testing</h2>

      <div
        data-testid="css-box"
        style={{
          backgroundColor: "rgb(0, 123, 255)",
          color: "white",
          width: "200px",
          height: "80px",
          padding: "15px",
          borderRadius: "10px",
        }}
      >
        CSS Validation Box
      </div>

      {/* 11. LINK ATTRIBUTE */}
      <h2>Link Testing</h2>

      <a
        data-testid="forgot-link"
        href="/forgot-password"
        title="Reset your password"
        target="_blank"
        rel="noreferrer"
      >
        Forgot Password?
      </a>
    </div>
  );
}

export default UIValidation;
