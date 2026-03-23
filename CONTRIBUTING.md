# Contributing

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [tree-sitter-cli](https://tree-sitter.github.io/tree-sitter-cli/): `npm install -g tree-sitter-cli`

## Development Setup

```sh
git clone https://github.com/Myriad4Link/tree-sitter-pdx_script
cd tree-sitter-pdx_script
tree-sitter generate
```

## Making Changes

1. Edit `grammar.js` with your changes
2. Regenerate and test: `tree-sitter generate && tree-sitter test`
3. Test against real PDX script files: `tree-sitter parse path/to/file.txt`

## Grammar Rules

- The `word` property must be set for keyword extraction to work
- `extras` only contains whitespace — do not add named rules to it
- `comment` is an explicit rule included via `repeat(choice(...))` in `source_file` and `block`
- `yes`/`no` and numbers are plain `word` tokens (not separate rules)

## Common Pitfalls

- **Do not add named rules to `extras`** — this breaks literal string tokens in tree-sitter 0.26.x. Only whitespace patterns belong in `extras`.
- **Do not use `token()` or regex patterns in `extras` for comments** — they cause tokens inside comments to be parsed incorrectly. Use an explicit `comment` rule instead.

## Submitting Changes

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure `tree-sitter generate` and `tree-sitter test` pass
5. Open a pull request

## Releasing

1. Update `version` in `tree-sitter.json` if needed
2. Tag and push:
   ```sh
   git tag v0.1.0
   git push origin v0.1.0
   ```
3. GitHub Actions will automatically build the WASM and attach it to the release
