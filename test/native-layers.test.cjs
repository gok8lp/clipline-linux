'use strict';
const test = require('node:test');
const assert = require('node:assert');
const {grabbingLayers} = require('../lib/native.cjs');

const layers = {
  'eDP-1': {levels: {
    0: [{namespace: 'quickshell:sidebarLeft'}],
    2: [{namespace: 'dms:frame'}],
    3: [{namespace: 'quickshell:sidebarLeft'}, {namespace: 'sag-panel'}, {namespace: 'quickshell:overview'}],
  }},
  'DP-5': {levels: {3: [{namespace: 'quickshell:sidebarLeft'}]}},
};

test('detects keyboard-grabbing panels on top/overlay levels only, deduplicated', () => {
  assert.deepStrictEqual(grabbingLayers(layers, undefined).sort(), ['quickshell:overview', 'quickshell:sidebarLeft']);
});
test('background-level and unrelated layers are ignored', () => {
  assert.deepStrictEqual(grabbingLayers({m: {levels: {0: [{namespace: 'quickshell:sidebarLeft'}], 3: [{namespace: 'sag-panel'}]}}}), []);
});
test('none disables, custom and invalid patterns are handled', () => {
  assert.deepStrictEqual(grabbingLayers(layers, 'none'), []);
  assert.deepStrictEqual(grabbingLayers(layers, 'sag-'), ['sag-panel']);
  assert.deepStrictEqual(grabbingLayers(layers, '(').sort(), ['quickshell:overview', 'quickshell:sidebarLeft']);
  assert.deepStrictEqual(grabbingLayers(null), []);
});
