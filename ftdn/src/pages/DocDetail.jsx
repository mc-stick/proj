import "../styles/layout.css";

export default function DocumentDetail() {
  const doc = {
    title: "Contrato A",
    status: "Pendiente",
    steps: ["Creado", "Enviado a Supervisor", "Pendiente de aprobación"],
  };

  return (
    <>
      <div className="container">
        <h1>{doc.title}</h1>

        <p><strong>Estado:</strong> {doc.status}</p>

        <h3>Flujo</h3>
        <ul className="steps">
          {doc.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        <button className="btn success">Enviar a aprobación</button>
      </div>
    </>
  );
}
