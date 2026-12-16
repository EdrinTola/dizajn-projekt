export async function api(path, { method = 'GET', body } = {}) {
  const token = sessionStorage.getItem('token');
  const response = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? 'Kërkesa dështoi');
  return data;
}
