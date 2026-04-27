import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import ButtonComponent from "./button.jsx";
import ImageComponent from "./ImageComponent.jsx";

function App() {
  return (
    <div>
    <ImageComponent
      src="https://placecats.com/300/200"
      alt="Un gattino carino"
    />
    <ButtonComponent buttonText="Cliccami subito!" />
      <ButtonComponent buttonText="Invia Form" />
  </div> );
}

export default App;
