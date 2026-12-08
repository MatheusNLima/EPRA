// Endereço base da API
// Em desenvolvimento (localhost / 127.0.0.1) usa o gateway local;
// em produção usa o back-end hospedado no Render.
const API_BASE_URL = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://localhost:3000/api'
    // TODO: trocar este endereço pela URL real do Web Service no Render
    : 'https://epra-api.onrender.com/api';
