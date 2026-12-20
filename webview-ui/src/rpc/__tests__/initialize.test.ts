import { afterEach, expect, it, vi } from 'vitest';
import { rpcClient } from '../rpcClient';

afterEach(() => {
  rpcClient.dispose();
  vi.unstubAllGlobals();
});

it('sends a message only after its listener is registered — the extension holds everything until then', () => {
  const calls: string[] = [];
  vi.stubGlobal('window', {
    addEventListener: (type: string) => calls.push(`listen:${type}`),
    removeEventListener: vi.fn(),
  });
  vi.stubGlobal('acquireVsCodeApi', () => ({ postMessage: () => calls.push('send') }));

  rpcClient.initialize();

  expect(calls[0]).toBe('listen:message');
  expect(calls).toContain('send');
});
