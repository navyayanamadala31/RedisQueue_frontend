import React from "react";
import ExcelUpload from "./ExcelUpload";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f6fa",
      }}
    >
      <ExcelUpload />
    </div>
  );
}

export default App;
