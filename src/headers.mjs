export function apiHeaders(token, accept = "application/vnd.github+json") {
  return { authorization: `Bearer ${token}`, accept, "x-github-api-version": "2022-11-28" };
}
