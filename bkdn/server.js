
require('dotenv').config(); 
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = 3000;



const wccApiUrl = process.env.WCC_API_URL;
const wccUser = process.env.WCC_USER;
const wccPassword = process.env.WCC_PASSWORD;




// HTML

const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));


app.use(cors({
  origin: 'http://localhost:5173', // permite tu frontend
  methods: ['GET', 'POST']
}));
//PERMITIR CUALQUIER ORIGEN SOLO DESARROLLO
// app.use(cors());



// Crear un cliente HTTP para hacer las solicitudes
const axiosInstance = axios.create({
  baseURL: wccApiUrl,
  auth: {
    username: wccUser,
    password: wccPassword
  },
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

// 🔎 Nueva ruta: búsqueda de documentos
app.get('/search', async (req, res) => {
  try {
    // Parámetros de búsqueda desde query string
    const { q = '*', limit = 10, offset = 1, orderBy = 'dInDate:Desc' } = req.query;
    console.log('DEBUGGERR', req)

    const response = await axiosInstance.get('/documents/files/quicksearch/items', {
      params: {
        q,
        limit,
        offset,
        orderBy,
      }
    });

    // Devuelve el JSON completo tal cual lo entrega WCC 
    res.json(response.data);

  } catch (error) {
    console.error('Error al buscar documentos en WCC:', error.message);
    res.status(500).json({ message: 'Error al buscar documentos en WCC' });
  }
});



app.get('/searchJS', async (req, res) => {
  try {
    const { value = "" } = req.query;
    const qRaw = String(value).trim();

    const searchAll = qRaw === "";

    const needle = qRaw.normalize().toLowerCase();

    if (!searchAll) {
      try {
        const directResp = await axiosInstance.get(`/documents/files/${encodeURIComponent(qRaw)}`);
        return res.json({ items: [directResp.data] });
      } catch (directErr) {
        if (directErr.response && directErr.response.status !== 404) {
          console.error("Error al pedir /documents/files/{id}:", directErr.response.status, directErr.response.data);
        } else {
          console.log(`/documents/files/${qRaw} no encontrado; usando quicksearch + filtrado.`);
        }
      }
    }

    const quickParams = {
      q: searchAll ? "*" : qRaw,
      limit: 500,
      offset: 1
    };

    const quickResp = await axiosInstance.get('/documents/files/quicksearch/items', { params: quickParams });

    const rawItems =
      quickResp.data.items ||
      quickResp.data.results ||
      quickResp.data.hits ||
      [];

    console.log(`QuickSearch devolvió ${rawItems.length} items (antes de filtrar).`);

    if (searchAll) {
      return res.json({ items: rawItems });
    }

    const normalizeText = (s = "") =>
      String(s).normalize()
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

    const filtered = rawItems.filter(item => {
      const dDocName  = normalizeText(item.dDocName || item.dDocNameValue || "");
      const dDocTitle = normalizeText(item.dDocTitle || item.title || "");

      return (
        dDocName.includes(needle) ||
        dDocTitle.includes(needle)
      );
    });

    console.log(`Filtrados a ${filtered.length} items que coinciden con "${needle}".`);

    return res.json({ items: filtered });

  } catch (error) {
    console.error("Error en /searchJS:", error.message);
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
      return res.status(error.response.status).json({ message: error.response.data || error.message });
    }
    res.status(500).json({ message: "Error al buscar en WCC" });
  }
});


app.get('/doc/:id', async (req, res) => {
  try {
    const docid = req.params.id;
    const response = await axiosInstance.get(`/documents/files/${docid}`);

    res.json(response.data);

  } catch (error) {
    console.error('Error al buscar documentos en WCC:', error.message);
    res.status(500).json({ message: 'Error al buscar documentos en WCC' });
  }
});


app.get('/doc/file/:id', async (req, res) => {
  try {
    const dID = req.params.id;

    const response = await axiosInstance.get(`/documents/files/${dID}/file`, {
      responseType: 'arraybuffer'
    });

    res.set({
      'Content-Type': response.headers['content-type'],
      'Content-Disposition': response.headers['content-disposition']
    });

    res.send(response.data);

  } catch (error) {
    console.error('Error al obtener archivo:', error.response?.data || error.message);
    res.status(500).json({ message: 'No se pudo abrir el archivo' });
  }
});


app.get('/doc/thumbnail/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const upstreamHeaders = {
      Accept: 'image/*, */*;q=0.8',
      'User-Agent': req.get('User-Agent') || 'Mozilla/5.0 (Node.js)',

    };

    const response = await axiosInstance.get(
      `/documents/files/${encodeURIComponent(id)}/thumbnail`,
      {
        responseType: 'arraybuffer',
        headers: upstreamHeaders,
        validateStatus: () => true
      }
    );

    /*console.log("THUMBNAIL STATUS:", response.status);
    console.log("UPSTREAM CONTENT-TYPE:", response.headers['content-type']);
    console.log("UPSTREAM CONTENT-DISPOSITION:", response.headers['content-disposition']);*/

    if (response.status !== 200) {
      return console.log(`⚠️ Miniatura NO disponible para: ${id}. Usando fallback.`);;
    }

    let contentType = response.headers['content-type'] || '';
    if (!contentType || contentType === 'application/octet-stream') {
      const buf = Buffer.from(response.data);
      if (buf.slice(0, 4).toString('hex').startsWith('89504e47')) contentType = 'image/png';
      else if (buf.slice(0, 3).toString('hex') === 'ffd8ff') contentType = 'image/jpeg';
      else if (buf.slice(0, 6).toString() === 'GIF87a' || buf.slice(0,6).toString() === 'GIF89a') contentType = 'image/gif';
      else contentType = contentType || 'application/octet-stream';
    }

    res.set({
      'Content-Type': contentType,
      'Content-Disposition': 'inline',
    });

    return res.send(Buffer.from(response.data));
  } catch (err) {
    console.error("ERROR getting thumbnail:", err && err.message ? err.message : err);
    return res.status(500).send("Error getting thumbnail");
  }
});



// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
