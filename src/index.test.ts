import { describe, it, expect, vi, beforeEach } from "vitest";
import workerClient from "./index.ts";

describe("workerClient", () => {
  let mockWorker: {
    postMessage: ReturnType<typeof vi.fn>;
    onmessage: ((e: MessageEvent) => void) | null;
    onerror: ((e: Event) => void) | null;
  };

  beforeEach(() => {
    mockWorker = {
      postMessage: vi.fn(),
      onmessage: null,
      onerror: null,
    };

    vi.stubGlobal(
      "Worker",
      vi.fn(function () {
        return mockWorker;
      }),
    );
  });

  it("creates the worker with the right path and resolves with the reply", async () => {
    mockWorker.postMessage.mockImplementation((text: string) => {
      mockWorker.onmessage?.({
        data: `Worker received: "${text}" -> Hello World!`,
      } as MessageEvent);
    });

    const send = workerClient();
    const reply = await send("Hello");

    expect(Worker).toHaveBeenCalledWith("/web-worker-template/web.worker.js");
    expect(mockWorker.postMessage).toHaveBeenCalledWith("Hello");
    expect(reply).toBe('Worker received: "Hello" -> Hello World!');
  });

  it("rejects when the worker emits an error", async () => {
    const fakeError = new Event("error");

    mockWorker.postMessage.mockImplementation(() => {
      mockWorker.onerror?.(fakeError);
    });

    const send = workerClient();

    await expect(send("Hello")).rejects.toBe(fakeError);
  });
});
