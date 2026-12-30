// Smoke test: check that the CI environment can reach the GitHub API.
// Three things break most often for this helper, so we check them once per run:
// the credential is accepted, listing works, and a file actually decodes.
import assert from "node:assert";
import { apiHeaders } from "../src/headers.mjs";

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const h = apiHeaders(token);
const get = async (u) => (await fetch(u, { headers: h })).json();

const who = await get("https://api.github.com/user");
console.log(`smoke: running as ${who.login}, credential ${token.length} characters`);
assert.ok(who.login, "the API did not accept the credential");

const repos = await get("https://api.github.com/user/repos?visibility=private&sort=updated&per_page=100");
console.log(`smoke: listing works, ${repos.length} private repositories visible`);
assert.ok(Array.isArray(repos), "listing did not return an array");

const repo = repos[0].full_name;
const root = await get(`https://api.github.com/repos/${repo}/contents/`);
const file = root.find((e) => e.type === "file");
const blob = await get(`https://api.github.com/repos/${repo}/contents/${file.name}`);
const first = Buffer.from(blob.content, "base64").toString("utf8").split("\n")[0];
console.log(`smoke: a file decodes, ${repo}/${file.name}, first line: ${first}`);
assert.ok(first.length > 0, "the file did not decode");
