const TestController = {};
const ENV = import.meta.env;
const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

TestController.callToAPI = async () => {
  try {
    const res = await fetch(`${API_URL}/test`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    const data = await res.json();
    console.log("Respuesta de la API:", data);
    return data;
  } catch (err) {
    console.error("Error al llamar la API:", err);
  }
};

export default TestController;
