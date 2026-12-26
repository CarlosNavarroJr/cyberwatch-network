import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";

import app from "../src/app.js";

test("GET /api/health returns a healthy response", async () => {
  const server = app.listen(0);

  try {
    await once(server, "listening");

    const address = server.address();

    const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);

    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.source, "ok");
    assert.equal(data.service, "CyberWatchNetwork API");
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test("unknown API routes return 404", async () => {
  const server = app.listen(0);

  try {
    await once(server, "listening");

    const address = server.address();

    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/unknown`,
    );

    assert.equal(response.status, 404);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
