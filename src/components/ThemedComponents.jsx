import React from "react";
import "./ThemedComponents.css";

/**
 * HOC: wraps a component with a theme (light/dark)
 * - Adds a themed container
 * - Passes theme down as a prop
 */
const withTheme = (WrappedComponent) => {
  return function ThemedComponent({ theme = "light", ...props }) {
    const themeClass = theme === "dark" ? "theme-dark" : "theme-light";

    return (
      <div className={`theme-wrapper ${themeClass}`}>
        <WrappedComponent {...props} theme={theme} />
      </div>
    );
  };
};

/**
 * Example components to demonstrate theming
 */
function Card({ theme, title = "Themed Card", text = "This is a themed component." }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>
      <span className="card-badge">Theme: {theme}</span>
    </div>
  );
}

function Button({ theme, label = "Themed Button" }) {
  return (
    <button className={`btn ${theme === "dark" ? "btn-dark" : "btn-light"}`}>
      {label}
    </button>
  );
}

// Wrap components with HOC
export const ThemedCard = withTheme(Card);
export const ThemedButton = withTheme(Button);
