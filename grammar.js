/**
 * @file PdxScript grammar for tree-sitter
 * @author Myriad4Link <mydisano.therme@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "pdx_script",

  extras: $ => [
    /\s+/,
  ],

  word: $ => $.word,

  rules: {
    source_file: $ => repeat(choice($.declaration, $.comment)),

    comment: () => /#.*/,

    declaration: $ => seq(
      field("name", $.word),
      "=",
      field("value", $.block),
    ),

    block: $ => seq(
      "{",
      repeat(choice($.key_value, $.comment)),
      "}",
    ),

    key_value: $ => seq(
      field("key", $.word),
      choice("=", ">", "<"),
      field("value", $.value),
    ),

    value: $ => choice(
      $.quoted_string,
      $.localisation_key,
      $.word,
      $.block,
    ),

    quoted_string: $ => seq('"', /[^"]+/, '"'),

    localisation_key: $ => seq(
      "[",
      $.word,
      "]",
    ),

    word: () => /[^\s{}\[\]()=#"<>]+/,
  },
});
