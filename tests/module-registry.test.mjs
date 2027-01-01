import test from 'node:test';
import assert from 'node:assert/strict';
import { moduleRegistry, validateModuleRegistry, getModule } from '../lib/module-registry.mjs';

test('all ten KƆGƆJI domains are registered', () => {
  assert.deepEqual(moduleRegistry.map(({ id }) => id), [
    'identity', 'rbac', 'transport', 'missions', 'tracking',
    'evidence', 'port-intelligence', 'route-network', 'regulatory', 'audit'
  ]);
});

test('module dependencies resolve and every module maps to existing data tables', () => {
  assert.deepEqual(validateModuleRegistry(), { ok: true, errors: [] });
  for (const module of moduleRegistry) {
    assert.ok(module.tables.length > 0, module.id);
    assert.ok(module.tables.every((table) => /^[a-z][a-z0-9_]*$/.test(table)));
  }
});

test('mission and regulatory modules are linked through evidence and audit dependencies', () => {
  assert.deepEqual(getModule('regulatory').dependsOn, ['port-intelligence', 'evidence']);
  assert.deepEqual(getModule('route-network').dependsOn, ['port-intelligence', 'missions', 'tracking', 'evidence']);
  assert.ok(getModule('port-intelligence').tables.includes('cities'));
  assert.deepEqual(getModule('route-network').tables, ['land_routes', 'land_route_stops', 'land_route_events']);
  assert.ok(getModule('audit').dependsOn.includes('route-network'));
  assert.ok(getModule('audit').dependsOn.includes('missions'));
  assert.ok(getModule('audit').dependsOn.includes('regulatory'));
});

test('unknown modules return null', () => {
  assert.equal(getModule('not-a-module'), null);
});
