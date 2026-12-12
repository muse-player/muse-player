import { useCallback, useEffect, useMemo, useState } from "react";

interface CodeLine {
  id: string;
  tokens: Token[];
}

interface Token {
  id: string;
  kind: TokenKind;
  text: string;
}

type TokenKind = "comment" | "function" | "keyword" | "number" | "plain" | "string";

const KEYWORDS: Record<string, true> = {
  as: true,
  async: true,
  await: true,
  break: true,
  case: true,
  catch: true,
  class: true,
  const: true,
  continue: true,
  default: true,
  delete: true,
  do: true,
  else: true,
  export: true,
  extends: true,
  finally: true,
  for: true,
  from: true,
  function: true,
  if: true,
  import: true,
  in: true,
  instanceof: true,
  interface: true,
  let: true,
  new: true,
  of: true,
  return: true,
  switch: true,
  throw: true,
  try: true,
  type: true,
  typeof: true,
  var: true,
  void: true,
  while: true,
  yield: true,
};

// Comments, strings, numbers, words, whitespace, then any punctuation run.
const TOKEN_PATTERN = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`|\d+(?:\.\d+)?|\w+|\s+|[^\w\s]+/g;

export interface CodeBlockProperties {
  code: string;
  copiedLabel: string;
  copyLabel: string;
  filename: string;
}

export function CodeBlock({ code, copiedLabel, copyLabel, filename }: CodeBlockProperties) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => splitLines(tokenize(code)), [code]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    }
    catch (error) {
      console.error("[code-block] clipboard write failed", error);
    }
  }, [code]);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timer = setTimeout(() => {
      setCopied(false);
    }, 1600);

    return () => {
      clearTimeout(timer);
    };
  }, [copied]);

  return (
    <div className="mp-code-block">
      <div className="mp-code-head">
        <span className="mp-code-file">{filename}</span>
        <button className="mp-code-copy" onClick={handleCopy} type="button">
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className="mp-code-pre">
        <code>
          {lines.map((line, lineIndex) => (
            <span className="mp-code-line" key={line.id}>
              <span aria-hidden="true" className="mp-code-num">
                {lineIndex + 1}
              </span>
              <span className="mp-code-text">
                {line.tokens.map(token =>
                  token.kind === "plain" && token.text.trim().length === 0
                    ? token.text
                    : (
                        <span className={`mp-tok-${token.kind}`} key={token.id}>
                          {token.text}
                        </span>
                      ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function classifyToken(text: string): TokenKind {
  if (text.startsWith("//") || text.startsWith("/*")) {
    return "comment";
  }
  if (/^["'`]/.test(text)) {
    return "string";
  }
  if (/^\d/.test(text)) {
    return "number";
  }
  return Object.hasOwn(KEYWORDS, text)
    ? "keyword"
    : "plain";
}

function splitLines(tokens: Token[]): CodeLine[] {
  const lines: CodeLine[] = [
    { id: "line-0", tokens: [] },
  ];

  for (const token of tokens) {
    const parts = token.text.split("\n");

    for (const [index, part] of parts.entries()) {
      if (index > 0) {
        lines.push({ id: `${token.id}-line-${index}`, tokens: [] });
      }
      if (part.length > 0) {
        lines[lines.length - 1].tokens.push({
          id: `${token.id}-${index}`,
          kind: token.kind,
          text: part,
        });
      }
    }
  }

  return lines;
}

function tokenize(code: string): Token[] {
  const tokens = Array.from(code.matchAll(TOKEN_PATTERN), (match, index) => ({
    id: `token-${index}`,
    kind: classifyToken(match[0]),
    text: match[0],
  }));

  // A word directly followed by "(" is a call, so colour it like one.
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];

    if (token.kind !== "plain" || !/\w/.test(token.text)) {
      continue;
    }

    let next = index + 1;

    while (next < tokens.length && tokens[next].text.trim() === "") {
      next += 1;
    }

    if (next < tokens.length && tokens[next].text.startsWith("(")) {
      token.kind = "function";
    }
  }

  return tokens;
}
