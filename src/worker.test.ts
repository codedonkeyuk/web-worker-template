// src/worker.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest";

describe("Hello World Web Worker", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("self", {
      onmessage: null,
      postMessage: vi.fn(),
    });
  });

  it("responds with the formatted hello world message", async () => {
    await import("./worker.js");

    self.onmessage?.({ data: "Hello" } as MessageEvent);

    expect(self.postMessage).toHaveBeenCalledWith(
      'Worker received: "Hello" -> Hello World!',
    );
  });
});
