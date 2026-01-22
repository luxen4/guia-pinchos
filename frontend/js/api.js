const API = "http://localhost:3000/api";

export async function getBares() {
  const res = await fetch(`${API}/bares`);
  return await res.json();
}

export async function getPinchosPorBar(id) {
  const res = await fetch(`${API}/bares/${id}/pinchos`);
  return await res.json();
}
