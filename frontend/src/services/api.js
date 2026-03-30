const API_URL = 'http://localhost:3000';

// GET
export const getPackages = async () => {
  const res = await fetch(`${API_URL}/packages`);
  return res.json();
};

// POST
export const createPackage = async (data) => {
  const res = await fetch(`${API_URL}/packages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

// PUT
export const updatePackage = async (id, data) => {
  const res = await fetch(`${API_URL}/packages/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

// DELETE
export const deletePackage = async (id) => {
  await fetch(`${API_URL}/packages/${id}`, {
    method: 'DELETE',
  });
};