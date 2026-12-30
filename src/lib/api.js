export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/** Calls the PickTutor API. Returns the data, or throws an ApiError with a message that is safe to show. */
export async function request(path, { method = 'GET', body, token, ...options } = {}) {
  let response;
  try {
    response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}${path}`, {
      method,
      headers: {
        ...(token && { authorization: `Bearer ${token}` }),
        ...(body !== undefined && { 'content-type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
      ...options,
    });
  } catch {
    throw new ApiError(0, 'offline', 'We could not reach PickTutor. Check your connection and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, data?.error?.code || 'server_error', data?.error?.message || 'Something went wrong. Please try again.');
  }
  return data;
}
