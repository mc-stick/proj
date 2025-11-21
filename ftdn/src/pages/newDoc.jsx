import { useState } from "react";
import "../styles/upload.css";

export default function UploadDocument() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setFile(e.dataTransfer.files[0]);
    setMessage("");
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Selecciona un archivo primero.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("document", file);

      const response = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Error al subir el archivo.");

      setMessage(`Archivo "${file.name}" subido correctamente!`);
      setFile(null);
    } catch (err) {
      console.error(err);
      setMessage("Error al subir el archivo.");
    }
  };

  return (
    <div className="upload-page">
      <h1>Subir Documento</h1>

      <div
        className="upload-box"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <p>{file ? file.name : "Arrastra y suelta un archivo aquí o selecciona uno"}</p>
        <input type="file" onChange={handleFileChange} />
      </div>

      <button className="upload-btn" onClick={handleUpload}>
        Subir Documento
      </button>

      {message && <p className="upload-message">{message}</p>}
    </div>
  );
}
