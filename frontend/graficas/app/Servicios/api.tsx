import axios from "axios";

const API_URL = "http://localhost:5000";

export const fetchPromedioPorCategoria = async () => {
  const response = await axios.get(`${API_URL}/promedio-por-categoria`);
  return Array.isArray(response.data) ? response.data : [];
};

export const fetchCantidadPorMarca = async () => {
  const response = await axios.get(`${API_URL}/cantidad-por-marca`);
  return Array.isArray(response.data) ? response.data : [];
};
