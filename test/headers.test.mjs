import assert from "node:assert";
import { apiHeaders } from "../src/headers.mjs";
const h = apiHeaders("abc");
assert.equal(h.authorization, "Bearer abc");
assert.equal(h["x-github-api-version"], "2022-11-28");
console.log("headers: ok");
