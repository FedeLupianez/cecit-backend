/**
 * Jest-only stub for @nestjs/cache-manager.
 *
 * @nestjs/cache-manager ships ESM-only and ts-jest (CJS) cannot load it,
 * which broke every unit suite importing the auth/accounts service chain.
 * Provides the DI token and a pass-through cache (wrap calls the factory
 * every time, so no caching happens under unit tests).
 */
const CACHE_MANAGER = Symbol('CACHE_MANAGER');

const passthrough = {
    get: async () => undefined,
    set: async () => undefined,
    del: async () => undefined,
    reset: async () => undefined,
    wrap: async (_key, fn) => fn(),
    store: {
        get: async () => undefined,
        set: async () => undefined,
        del: async () => undefined,
        reset: async () => undefined,
        wrap: async (_key, fn) => fn(),
    },
};

module.exports = { CACHE_MANAGER, ...passthrough, default: passthrough };
