import { createElement } from 'react';
import type { ReactElement } from 'react';
import type { MathExpression } from '../types/portfolio';

/**
 * Native MathML: React creates elements in the MathML namespace beneath <math>.
 * Use explicit nodes, never raw HTML or a runtime parser of arbitrary text.
 */
function renderExpression(expression: MathExpression, key: number): ReactElement {
  const [tag, ...children] = expression;
  const props = tag === 'mspace' ? { key, width: '1em' } : { key };
  return createElement(
    tag,
    props,
    ...children.map((child, i) => typeof child === 'string' ? child : renderExpression(child, i)),
  );
}

export function MathFormula({ expression, formula }: {
  expression: MathExpression;
  formula: string;
}) {
  return (
    <div className="math-scroll" tabIndex={0} role="region" aria-label="Mathematical formula">
      {createElement(
        'math',
        { xmlns: 'http://www.w3.org/1998/Math/MathML', display: 'block' },
        createElement(
          'semantics',
          null,
          renderExpression(expression, 0),
          createElement('annotation', { encoding: 'text/plain' }, formula),
        ),
      )}
    </div>
  );
}
