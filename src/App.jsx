import React from "react";
import { ThemedButton, ThemedCard } from "./components/ThemedComponents";

export default function App() {
  const [theme, setTheme] = React.useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme === "dark" ? "app app-dark" : "app app-light"}>
      <header className="app-header">
        <h2>Mini Project 4: Themed Components (HOC)</h2>
        <button className="toggle" onClick={toggleTheme}>
          Toggle Theme ({theme})
        </button>
      </header>

      <ThemedCard
        theme={theme}
        title="Welcome!"
        text="This card is wrapped by an HOC and changes theme."
      />

      <ThemedButton theme={theme} label="Click Me" />
    </div>
  );
}
