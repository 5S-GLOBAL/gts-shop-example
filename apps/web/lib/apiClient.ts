// lib/apiClient.ts
type ApiClientOptions = {
  headers?: HeadersInit;
  cookies?: string; // для SSR
};

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  clientOptions: ApiClientOptions = {}
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'; // BFF адрес

  const headers = {
    ...options.headers,
    ...(clientOptions.cookies ? { cookie: clientOptions.cookies } : {}),
  };

  const res = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include', // чтобы передавались cookie на клиенте
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}
