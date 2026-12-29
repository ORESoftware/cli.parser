
## Using Cli.Parser  ( @oresoftware/cli )


### install

```bash
  npm install @oresoftware/ci
```

### Using the options

By default, flags can appear after positional arguments. When wrapping
another command, set `stopParsingUponFirstValue` to pass the first positional
argument and everything after it through unchanged in `values`.
Arguments consumed by options such as `--profile dev` do not stop parsing.

```js
const {CliParser, Type} = require('@oresoftware/cli');
const parser = new CliParser([
  {name: 'profile', type: Type.String},
  {name: 'interactive', short: 'i', type: Type.Boolean}
], {stopParsingUponFirstValue: true});

const {opts, values} = parser.parse(['--profile', 'dev', '-i', 'ubuntu', 'bash', '-l']);
// opts: {profile: 'dev', interactive: true}
// values: ['ubuntu', 'bash', '-l']
```



### Using env vars

```bash
export my_env_var='{"value":"foo"}'
```

env vars have to use JSON
