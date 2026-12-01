import { createElement } from 'react';
import type { ReactElement } from 'react';
import type { MathExpression } from '../types/portfolio';

/**
 * Native MathML: React creates elements in the MathML namespace beneath <math>.
 * Use explicit nodes, never raw HTML or a runtime parser of arbitrary text.
 */
function renderExpression(expression: MathExpression, key: number): ReactElement {
  const [tag, ...children] = expression;
  const props = tag === 'mspace' ? { key, width: '1em' } : tag === 'mover' ? { key, accent: 'true' } : { key };
  return createElement(
    tag,
    props,
    ...children.map((child, i) => typeof child === 'string' ? child : renderExpression(child, i)),
  );
}

interface MathProps {
  expression: MathExpression;
  formula: string;
}

function MathMarkup({ expression, formula, display }: MathProps & { display: 'inline' | 'block' }) {
  return createElement(
    'math',
    { xmlns: 'http://www.w3.org/1998/Math/MathML', display, className: display === 'inline' ? 'math-inline' : undefined },
    createElement(
      'semantics',
      null,
      renderExpression(expression, 0),
      createElement('annotation', { encoding: 'text/plain' }, formula),
    ),
  );
}

/** Use this in HTML figure labels and captions, not inside SVG <text>. */
export function InlineMath(props: MathProps) {
  return <MathMarkup {...props} display="inline" />;
}

export function MathFormula(props: MathProps) {
  return (
    <div className="math-scroll" tabIndex={0} role="region" aria-label="Mathematical formula">
      <MathMarkup {...props} display="block" />
    </div>
  );
}
