export default function Approvals() {
  const pending = [
    { id: 1, title: "Contrato A" },
    { id: 2, title: "Solicitud de Compra" },
  ];

  return (
    <>
      <div className="container">
        <h1>Pendientes por Aprobar</h1>

        {pending.map((item) => (
          <div key={item.id} className="approval-card">
            <h3>{item.title}</h3>
            <button className="btn success">Aprobar</button>
            <button className="btn danger">Rechazar</button>
          </div>
        ))}
      </div>
    </>
  );
}
