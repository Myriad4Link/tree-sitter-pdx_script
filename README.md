# tree-sitter-pdx_script

[tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Paradox Interactive script files (`.txt` and `.gui`).

## Supported File Types

- `.txt` — Event files, decision files, and other game scripts
- `.gui` — GUI definition files

## Language Overview

PDX scripts are key-value configuration files with block syntax:

```
# Declarations at the top level
name = "player_tag"

# Blocks with key-value pairs
settings = {
    difficulty = hard
    rules = {
        ironman = yes
    }
}

# Localisation keys
tooltip = [MY_LOCALIZATION_KEY]

# Quoted and unquoted values are equivalent
icon = "GFX_icon"    # same as: icon = GFX_icon
```

### Node Types

| Node Type | Description | Example |
|-----------|-------------|---------|
| `declaration` | Top-level key = value/block | `name = "foo"` |
| `key_value` | Key-value pair inside a block | `icon = "bar"` |
| `block` | Curly-brace delimited body | `{ ... }` |
| `key` | Identifier on the left side | `name`, `icon` |
| `value` | Right-hand side of an assignment | `"foo"`, `{ ... }`, `[LOC_KEY]` |
| `word` | Unquoted token or number | `foo`, `42`, `yes` |
| `quoted_string` | Double-quoted string | `"foo bar"` |
| `localisation_key` | Square-bracket key | `[MY_KEY]` |
| `comment` | Line comment | `# a comment` |

## Installation

```sh
git clone https://github.com/Myriad4Link/tree-sitter-pdx_script
cd tree-sitter-pdx_script
```

### WASM

```sh
npx tree-sitter build --wasm
```

## License

[MIT](./LICENSE)
