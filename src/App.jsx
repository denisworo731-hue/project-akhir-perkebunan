// src/App.jsx
import React from "react";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ padding: "20px", flexGrow: 1 }}>
        <h1>Halaman Konten</h1>
        <p>Konten utama ditampilkan di sini.</p>
      </div>
    </div>
  );
}

export default App;

