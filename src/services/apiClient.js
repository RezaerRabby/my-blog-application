


const BASE_URL = "https://jsonplaceholder.typicode.com";

const apiClient = async ({ endpoint, method = "GET", body }) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    ...(body && { body: JSON.stringify(body) }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
};

export default apiClient;
