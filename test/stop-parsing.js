'use strict';

// Run after compiling: node test/stop-parsing.js
const assert = require('assert');
const {CliParser, Type} = require('../dist/main');

const options = [
  {name: 'tty', short: 't', type: Type.Boolean},
  {name: 'interactive', short: 'i', type: Type.Boolean},
  {name: 'profile', short: 'p', type: Type.String},
  {name: 'verbose', type: Type.Boolean, default: false}
];

const parser = new CliParser(options, {stopParsingUponFirstValue: true});
const tail = ['ubuntu', 'bash', '--verbose', '--child=value', '-it', '--', ''];
const argv = ['--profile', 'dev', '-it'].concat(tail);
const result = parser.parse(argv);

assert.deepStrictEqual(result.values, tail);
assert.deepStrictEqual(result.opts, {tty: true, interactive: true, profile: 'dev', verbose: false});
assert.deepStrictEqual(result.order.map(entry => entry.name), ['profile', 'interactive', 'tty']);
assert.deepStrictEqual(result.groups, [{tty: true, interactive: true}]);
assert.deepStrictEqual(argv, ['--profile', 'dev', '-it'].concat(tail));

// A flag's argument isn't positional. A later flag still belongs to this parser.
assert.strictEqual(parser.parse(['-p', 'dev', '--verbose']).opts.verbose, true);
assert.deepStrictEqual(parser.parse(['child', '--unknown']).values, ['child', '--unknown']);
assert.throws(() => parser.parse(['--unknown', 'child']));
assert.throws(() => new CliParser(options, {stopParsingUponFirstValue: 'false'}));

// By default flags can still follow positional values.
const ordinary = new CliParser(options).parse(['child', '--verbose']);
assert.strictEqual(ordinary.opts.verbose, true);
assert.deepStrictEqual(ordinary.values, ['child']);
