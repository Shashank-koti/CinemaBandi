import { useState } from "react";
import "./App.css";

function App() {
  return (
    <>
      <div style={{ height: "100vh" }}>
        <iframe
          src="/CinemaBandiMenuCard.pdf"
          width="100%"
          height="100%"
          title="PDF Viewer"
        />
      </div>
    </>
  );
}

export default App;
