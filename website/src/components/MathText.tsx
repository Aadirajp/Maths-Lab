import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; content: string }
  | { kind: 'inline-math'; content: string }
  | { kind: 'display-math'; content: string }
  | { kind: 'code'; content: string }
  | { kind: 'bold'; content: string };

function tokenize(input: string): Segment[] {
  const segments: Segment[] = [];
  // Matches $$...$$, $...$, `...`, or **...** cleanly without crossing unescaped newlines in inline tokens
  const pattern = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$|`[^`\n]+?`|\*\*[^*\n]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', content: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({ kind: 'display-math', content: token.slice(2, -2).trim() });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({ kind: 'inline-math', content: token.slice(1, -1) });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      segments.push({ kind: 'code', content: token.slice(1, -1) });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ kind: 'bold', content: token.slice(2, -2) });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', content: input.slice(lastIndex) });
  }

  return segments;
}

function renderKatexHtml(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => tokenize(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
        }
        if (seg.kind === 'code') {
          return (
            <code
              key={idx}
              className="font-mono-num rounded bg-[#EDE5D8] px-1.5 py-0.5 text-[0.88em] text-[#181715]"
            >
              {seg.content}
            </code>
          );
        }
        if (seg.kind === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-[#181715]">
              {seg.content}
            </strong>
          );
        }
        if (seg.kind === 'display-math') {
          const html = renderKatexHtml(seg.content, true);
          return (
            <span
              key={idx}
              className="block my-1.5 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        const html = renderKatexHtml(seg.content, false);
        return (
          <span
            key={idx}
            className="inline max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

interface DisplayFormulaProps {
  expression: string;
  className?: string;
}

export const DisplayFormula: React.FC<DisplayFormulaProps> = ({
  expression,
  className = '',
}) => {
  const html = useMemo(() => renderKatexHtml(expression, true), [expression]);

  return (
    <div
      className={`overflow-x-auto py-1 text-center ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
