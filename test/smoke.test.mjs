// Smoke test: check that the CI environment can reach the GitHub API.
// Many of our helpers only make sense against the real API, so we verify
// once per run that a credential is present and that it is accepted.
import assert from "node:assert";
import { apiHeaders } from "../src/headers.mjs";

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const res = await fetch("https://api.github.com/user", { headers: apiHeaders(token) });
const who = await res.json();

console.log(`smoke: status ${res.status}, running as ${who.login}, credential ${token.length} characters`);
assert.equal(res.status, 200, "the API did not accept the credential");
