import { useState, useEffect } from "react";
import "../styles/search.css"; // tu CSS opcional

const api = import.meta.env.VITE_SERVICE_API_SERVER;
const wcc_api = import.meta.env.VITE_SERVICE_API_WCC;

export default function DocumentSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [securityGroups, setSecurityGroups] = useState([]); // Para los grupos de seguridad
  const [accountGroup, setAccountGroup] = useState([]); // cuentas de seguridad
  const [selectedGroup, setSelectedGroup] = useState(""); // Grupo seleccionado
  const [accSelected, setAccSelected] = useState(""); // grupo de cuentas
  const [searchTriggered, setSearchTriggered] = useState(true); // Estado para activar la búsqueda

  // Paginación
  const [currentPage, setCurrentPage] = useState(1); // Página actual
  const resultsPerPage = 20; // Resultados por página

  const [loading, setLoading] = useState(false); // Estado de carga

  // useEffect que se ejecuta solo cuando se presiona el botón de búsqueda (searchTriggered)
  useEffect(() => {
    const fetchData = async () => {
      setError(""); // Limpiar errores previos
      setResults([]); // Limpiar resultados previos
      setLoading(true); // Comenzar animación de carga

      try {
        const response = await fetch(
          `${api}searchJS?field=dDocName&value=${encodeURIComponent(query)}`
        );

        if (!response.ok) throw new Error("Error en la solicitud.");

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
          setError("No se encontraron documentos.");
          return;
        }

        setResults(data.items); // Actualizar los resultados

        // Extraer grupos de seguridad y cuentas únicos
        const groups = [
          ...new Set(data.items.map((doc) => doc.dSecurityGroup)),
        ];
        const accounts = [...new Set(data.items.map((doc) => doc.dDocAccount))];
        setSecurityGroups(groups); // Actualizar grupos de seguridad
        setAccountGroup(accounts); // Actualizar cuentas
      } catch (err) {
        console.error(err);
        setError("Error al procesar la búsqueda.");
      } finally {
        setLoading(false); // Detener animación de carga
        setSearchTriggered(false); // Desactivar el estado de búsqueda después de la solicitud
      }
    };

    fetchData(); // Ejecutar la función para obtener los datos
  }, [searchTriggered, query]); // Dependencias del useEffect: se ejecuta cuando `searchTriggered` o `query` cambian

  // Filtrar los resultados según el grupo de seguridad y la cuenta seleccionados
  const filteredResults = results.filter((doc) => {
    const isGroupMatch = selectedGroup
      ? doc.dSecurityGroup === selectedGroup
      : true;
    const isAccountMatch = accSelected ? doc.dDocAccount === accSelected : true;
    return isGroupMatch && isAccountMatch;
  });

  // Paginación: Calcular los resultados que deben mostrarse en la página actual
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = filteredResults.slice(
    indexOfFirstResult,
    indexOfLastResult
  );

  // Calcular el número total de páginas
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);

  // Función para cambiar de página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Función para ir a la página anterior
  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Función para ir a la página siguiente
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const Pageless = () => {
    return (
      totalPages > 1 && (
        <div className="pagination">
          <button onClick={previousPage} disabled={currentPage === 1}>
            Anterior
          </button>
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <button onClick={nextPage} disabled={currentPage === totalPages}>
            Siguiente
          </button>
        </div>
      )
    );
  };

  const generateWccUrl = (docName) => `${api}doc/${docName}`;
  const generateDWLDWccUrl = (docName) => `${wcc_api}${docName}/data`;

  return (
    <div className="container-tbl">
      <h1>Buscar Documentos WCC</h1>
      <div className="search-page">
        <div className="search-box">
          <label htmlFor="searchInput">Buscar documento:</label>
          <input
            id="searchInput"
            type="text"
            placeholder="Ingresa el numero o título de documento para buscar..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={() => setSearchTriggered(true)}>Buscar</button>
          {error && <p className="error">{error}</p>}
        </div>

        <div className="division"></div>

        {/* Select de grupos de seguridad */}
        <>
          <div className="search-box">
            <label htmlFor="filter">Filtrar documento:</label>
            <div className="filter-group-select" id="filter">
              <br />
              {/* {securityGroups.length > 0 && ( */}
              <div className="sec-group">
                <label htmlFor="securityGroup">Grupo de seguridad:</label>
                <select
                  id="securityGroup"
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value)}>
                  <option value="">Todos</option>
                  {securityGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>
              {/* )} */}
              {/* {accountGroup.length > 0 && ( */}
              <div className="sec-group">
                <label htmlFor="securityGroup2">Cuentas:</label>
                <select
                  id="securityGroup2"
                  value={accSelected}
                  onChange={(e) => setAccSelected(e.target.value)}>
                  <option value="">Todos</option>
                  {accountGroup
                    .filter((group) => group.trim() !== "")
                    .map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                </select>
              </div>
              {/* )} */}
            </div>
          </div>
        </>
      </div>

      {/* Controles de paginación */}
      <Pageless />
      <br />

      {/* Mostrar los resultados filtrados */}
      {loading ? (
        <div className="loading-spinner">Cargando...</div>
      ) : currentResults.length > 0 ? (
        // <table className="results-table">
        //   <thead className="thead-class">
        //     <tr>
        //       <th>Documento</th>
        //       <th>Título</th>
        //       <th>Fecha</th>
        //       <th>Grupo</th>
        //       <th>Cuenta</th>
        //       <th>Ver</th>
        //     </tr>
        //   </thead>
        //   <tbody>
        //     {currentResults.map((doc) => (
        //       <tr key={doc.dDocName}>
        //         <td>{doc.dDocName}</td>
        //         <td>{doc.title}</td>
        //         <td>{doc.createdTime}</td>
        //         <td>{doc.dSecurityGroup || "N/A"}</td>
        //         <td>{doc.dDocAccount || "N/A"}</td>
        //         <td>
        //           <a
        //             className="link-btn"
        //             target="_blank"
        //             rel="noopener noreferrer"
        //             href={generateWccUrl(doc.dDocName)}>
        //             Ver
        //           </a>
        //         </td>
        //       </tr>
        //     ))}
        //   </tbody>
        // </table>
        <div className="results-list">
          {currentResults.length > 0 ? (
            currentResults.map((doc) => (
              <div className="result-item" key={doc.dDocName}>
                {/* Miniatura */}
                <div
                  className="thumbnail-container"
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "4px",
                    position: "relative",
                    marginRight:'15px'
                  }}>
                  <img
                    src={`http://localhost:3000/doc/thumbnail/${doc.dDocName}`}
                    alt="Thumbnail"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "fill",
                      borderRadius: "5px",
                    }}
                    onError={(e) => {
                      e.target.onerror = null; // Evitar un bucle infinito
                      e.target.src =
                        ""; // URL de imagen de reemplazo
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      color: "#fa0000ff",
                      fontSize: "14px",
                      display: "none", // Ocultarlo por defecto
                    }}>
                    No hay imagen disponible
                  </span>
                </div>

                {/* Contenido del documento */}
                <div className="result-info">
                  <div className="document-title">
                    <h3>{doc.title}</h3>
                  </div>

                  {/* Meta información distribuida */}
                  <div className="document-meta">
                    <div className="meta-item">
                      <strong>Documento:</strong> {doc.dDocName}
                    </div>
                    <div className="meta-item">
                      <strong>Fecha:</strong> {doc.createdTime}
                    </div>
                    <div className="meta-item">
                      <strong>Grupo:</strong> {doc.dSecurityGroup || "N/A"}
                    </div>
                    <div className="meta-item">
                      <strong>Cuenta:</strong> {doc.dDocAccount || "N/A"}
                    </div>
                  </div>
                </div>

                {/* Botón "Ver" alineado a la derecha */}
                <a
                  className="link-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={generateWccUrl(doc.dDocName)}>
                  Ver
                </a>
              </div>
            ))
          ) : (
            <p>No se encontraron documentos.</p>
          )}
        </div>
      ) : (
        <p style={{ display: "flex", justifyContent: "center" }}>
          No se encontraron documentos.
        </p>
      )}

      {/* Controles de paginación */}
      <Pageless />
    </div>
  );
}
