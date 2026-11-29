
const API_URL = "https://khaymin-student-portal-backend.onrender.com";

export async function checkBackend() {
  const response = await fetch(`${API_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return await response.json();
}
