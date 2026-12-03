/**
 * Jest-only stub for @nestjs/schedule (ESM-only, ts-jest/CJS cannot load it).
 * CronExpression values are never parsed under unit tests, so any string key
 * is fine; cron/interval decorators become no-ops.
 */
const CronExpression = new Proxy({}, { get: (_t, prop) => String(prop) });

const methodDecorator = () => (_target, _key, descriptor) => descriptor;

module.exports = {
    CronExpression,
    Cron: methodDecorator,
    Interval: methodDecorator,
    Timeout: methodDecorator,
    SchedulerRegistry: class SchedulerRegistry {},
    default: { CronExpression, Cron: methodDecorator },
};
