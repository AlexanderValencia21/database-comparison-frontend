import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 0, // Sin timeout - permite consultas de larga duración (hasta 40+ minutos)
});

// Interceptor para logging (opcional, útil para debug)
api.interceptors.request.use(
  (config) => {
    console.log("API Request:", config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error("API Error:", error.response?.status, error.message);
    return Promise.reject(error);
  }
);

// ========== ENDPOINTS ==========

/**
 * Obtener el estado de salud de las conexiones
 */
export const getHealth = async () => {
  try {
    const response = await api.get("/health");
    return response.data;
  } catch (error) {
    console.error("Error en getHealth:", error);
    throw error;
  }
};

/**
 * Obtener todas las consultas disponibles
 */
export const getQueries = async () => {
  try {
    const response = await api.get("/api/queries");
    return response.data;
  } catch (error) {
    console.error("Error en getQueries:", error);
    throw error;
  }
};

/**
 * Obtener detalles de una consulta específica
 */
export const getQueryDetail = async (queryId) => {
  try {
    const response = await api.get(`/api/queries/${queryId}`);
    return response.data;
  } catch (error) {
    console.error("Error en getQueryDetail:", error);
    throw error;
  }
};

/**
 * Ejecutar una consulta
 * @param {string} queryId - ID de la consulta
 * @param {string} database - 'postgres' o 'clickhouse'
 */
export const executeQuery = async (queryId, database) => {
  try {
    const response = await api.post("/api/execute", {
      query_id: queryId,
      database: database,
    });
    return response.data;
  } catch (error) {
    console.error("Error en executeQuery:", error);
    throw error;
  }
};

/**
 * Obtener consultas por categoría
 * @param {string} category - 'normal', 'error', 'complejo'
 */
export const getQueriesByCategory = async (category) => {
  try {
    const response = await api.get(`/api/queries/category/${category}`);
    return response.data;
  } catch (error) {
    console.error("Error en getQueriesByCategory:", error);
    throw error;
  }
};

export default api;
