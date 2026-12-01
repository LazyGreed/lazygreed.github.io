import { useState } from 'react';
import { TechnicalFigure } from '../TechnicalFigure';
import { projectFlows } from '../../data/projectFlows';

interface ProjectArchitectureDiagramProps {
  kind: keyof typeof projectFlows;
  projectTitle: string;
}

export function ProjectArchitectureDiagram({
  kind,
  projectTitle,
}: ProjectArchitectureDiagramProps) {
  const nodes = projectFlows[kind];
  const [selectedId, setSelectedId] = useState(nodes[0].id);
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <TechnicalFigure
      figureNumber="FIG. ARCH"
      kindLabel="How the system works"
      caption={`A conceptual view of ${projectTitle}. Select a component to learn what it contributes.`}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {nodes.map((node) => {
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={active}
              className={`border p-4 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                  : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
              }`}
            >
              <span
                className={`block font-mono text-xs uppercase tracking-[0.08em] ${
                  active ? 'text-[#F7F7F2]' : 'text-[#656A67]'
                }`}
              >
                {node.role}
              </span>
              <span className="mt-1.5 block font-sans text-sm font-semibold">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 border border-[#DCDDD5] bg-[#EFEFE8]/50 p-4">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#3548D5]">
          How it works · {selected.role}
        </span>
        <p className="mt-2 article-prose text-sm leading-[1.65] text-[#17191B]">
          {selected.detail}
        </p>
      </div>
    </TechnicalFigure>
  );
}
