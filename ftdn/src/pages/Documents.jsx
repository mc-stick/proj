import "../styles/layout.css";

export default function Documents() {
  const docs = [
    { id: 1, title: "Contrato A", status: "Pendiente" },
    { id: 2, title: "Factura 23", status: "Aprobado" },
  ];

  return (
    <>
      <div className="container">
        <h1>Mis Documentos</h1>

        <table className="table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {docs.map((d) => (
              <tr key={d.id}>
                <td>{d.title}</td>
                <td>{d.status}</td>
                <td>
                  <button className="btn">Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
