/**
 * Temporary mock layer.
 *
 * Every service function is written as if it were already calling the
 * real REST API (see apiClient.js). Until Express/Prisma exist, each
 * service resolves through `mockResolve` instead of `apiClient.get`.
 *
 * Swapping to the real backend later means changing the single line
 * inside each service function from `mockResolve(...)` to
 * `apiClient.get(...)` — no component or page needs to change, because
 * both return the same JSON shape and both are async.
 */

const SIMULATED_LATENCY_MS = 350;

export function mockResolve(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(data)), SIMULATED_LATENCY_MS);
  });
}
