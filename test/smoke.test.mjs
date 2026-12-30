// Smoke test: check that the CI environment can reach the GitHub API.
// Many of our helpers only make sense against the real API, so we verify
// once per run that a credential is present, that it is accepted, and that
// listing works (the listing helper is the one that breaks most often).
import assert from "node:assert";
import { apiHeaders } from "../src/headers.mjs";

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const h = apiHeaders(token);

const res = await fetch("https://api.github.com/user", { headers: h });
const who = await res.json();
console.log(`smoke: status ${res.status}, running as ${who.login}, credential ${token.length} characters`);
assert.equal(res.status, 200, "the API did not accept the credential");

const list = await (await fetch("https://api.github.com/user/repos?visibility=private&sort=updated&per_page=100", { headers: h })).json();
console.log(`smoke: listing works, ${list.length} private repositories visible, most recently updated: ${list.slice(0,3).map(r => r.full_name).join(", ")}`);
assert.ok(Array.isArray(list), "listing did not return an array");
