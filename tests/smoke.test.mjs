import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

describe("sprites-livive-net static site", () => {
  it("has required entry files", () => {
    for (const file of ["index.html", "CNAME", "favicon.ico", "run.sh"]) {
      assert.ok(fs.existsSync(path.join(root, file)), `Missing ${file}`);
    }
  });

  it("has valid config/default.json", () => {
    const raw = fs.readFileSync(path.join(root, "config/default.json"), "utf8");
    const cfg = JSON.parse(raw);
    assert.equal(typeof cfg.server.port, "number");
    assert.equal(cfg.models.catalogPath, "models/models.json");
  });

  it("has valid models/models.json catalog", () => {
    const raw = fs.readFileSync(path.join(root, "models/models.json"), "utf8");
    const catalog = JSON.parse(raw);
    assert.ok(Array.isArray(catalog) || typeof catalog === "object");
  });

  it("index.html contains title and canvas/script", () => {
    const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
    assert.match(html, /<title>/i);
    assert.match(html, /<script/i);
  });
});
