export async function api(
  url: string,
  options: RequestInit = {},
  retry = true
): Promise<Response> {
  options.credentials = "include";

  const res = await fetch(url, options);

  if (res.status === 401 && retry) {
    const refresh = await fetch("http://localhost:4000/auth/refresh", {
      method: "POST",
      credentials: "include",
    });

    if (refresh.ok) {
      return api(url, options, false);
    }
  }

  return res;
}
