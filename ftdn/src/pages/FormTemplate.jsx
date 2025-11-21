import { useState } from "react";
import "../styles/formTemplate.css";

export default function FormTemplate() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    edad: "",
    descripcion: "",
    genero: "",
    suscripcion: false,
    preferencias: [],
    tema: "claro",
    archivo: null,
    aceptaTerminos: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      if (name === "preferencias") {
        let updated = [...formData.preferencias];
        if (checked) {
          updated.push(value);
        } else {
          updated = updated.filter((item) => item !== value);
        }
        setFormData({ ...formData, preferencias: updated });
      } else {
        setFormData({ ...formData, [name]: checked });
      }
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos del formulario:", formData);
    alert("Formulario enviado! Revisa la consola.");
  };

  return (
    <div className="form-page">
      <h1>Formulario de Plantilla</h1>

      <form className="form-container" onSubmit={handleSubmit}>
        {/* Input de texto */}
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ingresa tu nombre"
          required
        />

        {/* Input email */}
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="ejemplo@correo.com"
          required
        />

        {/* Input password */}
        <label>Contraseña:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="********"
          required
        />

        {/* Input number */}
        <label>Edad:</label>
        <input
          type="number"
          name="edad"
          value={formData.edad}
          onChange={handleChange}
          min="0"
          placeholder="Tu edad"
        />

        {/* Textarea */}
        <label>Descripción:</label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Escribe algo sobre ti..."
        />

        {/* Select */}
        <label>Género:</label>
        <select name="genero" value={formData.genero} onChange={handleChange}>
          <option value="">Selecciona</option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
          <option value="otro">Otro</option>
        </select>

        {/* Radio buttons */}
        <label>Tema preferido:</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="tema"
              value="claro"
              checked={formData.tema === "claro"}
              onChange={handleChange}
            />{" "}
            Claro
          </label>
          <label>
            <input
              type="radio"
              name="tema"
              value="oscuro"
              checked={formData.tema === "oscuro"}
              onChange={handleChange}
            />{" "}
            Oscuro
          </label>
        </div>

        {/* Checkbox */}
        <label>Preferencias:</label>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="preferencias"
              value="notificaciones"
              checked={formData.preferencias.includes("notificaciones")}
              onChange={handleChange}
            />{" "}
            Notificaciones
          </label>
          <label>
            <input
              type="checkbox"
              name="preferencias"
              value="newsletter"
              checked={formData.preferencias.includes("newsletter")}
              onChange={handleChange}
            />{" "}
            Newsletter
          </label>
        </div>

        {/* Toggle switch */}
        <label className="switch-label">Suscripción activa:</label>
        <label className="switch">
          <input
            type="checkbox"
            name="suscripcion"
            checked={formData.suscripcion}
            onChange={handleChange}
          />
          <span className="slider"></span>
        </label>

        {/* File upload */}
        <label>Subir archivo:</label>
        <input type="file" name="archivo" onChange={handleChange} />

        {/* Checkbox aceptar terminos */}
        <label className="terms">
          <input
            type="checkbox"
            name="aceptaTerminos"
            checked={formData.aceptaTerminos}
            onChange={handleChange}
            required
          />{" "}
          Acepto los términos y condiciones
        </label>

        <button type="submit" className="submit-btn">
          Enviar
        </button>
      </form>
    </div>
  );
}
