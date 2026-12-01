/** Conceptual module boundaries, not runtime traces. */
export const projectFlows = {
  "ftc-struct": [
    {
      "id": "stage-1",
      "label": "01 · Layout",
      "role": "Propose + label",
      "detail": "Geometry and visual evidence produce page-region proposals."
    },
    {
      "id": "stage-2",
      "label": "02 · Table",
      "role": "Recover cells",
      "detail": "Row and column structure is evaluated against a table incumbent."
    },
    {
      "id": "stage-3",
      "label": "03 · Order",
      "role": "Resolve sequence",
      "detail": "Direction-aware geometry is a strong control for learned order."
    }
  ],
  "quintet": [
    {
      "id": "stage-1",
      "label": "01 · Scope",
      "role": "Coordinator",
      "detail": "Define acceptance and assign ownership."
    },
    {
      "id": "stage-2",
      "label": "02 · Delegate",
      "role": "Native workers",
      "detail": "Harness-specific workers investigate and implement bounded tasks."
    },
    {
      "id": "stage-3",
      "label": "03 · Verify",
      "role": "Evidence",
      "detail": "Independent review and checks report the outcome."
    }
  ],
  "khmerocr-portal": [
    {
      "id": "stage-1",
      "label": "01 · Upload",
      "role": "Document",
      "detail": "Submit input and track the OCR job."
    },
    {
      "id": "stage-2",
      "label": "02 · Review",
      "role": "Correction",
      "detail": "Inspect recognition results and correct mistakes."
    },
    {
      "id": "stage-3",
      "label": "03 · Export",
      "role": "Output",
      "detail": "Export the reviewed document."
    }
  ],
  "ai-portal": [
    {
      "id": "stage-1",
      "label": "01 · Discover",
      "role": "Content",
      "detail": "Organize AI services and resources."
    },
    {
      "id": "stage-2",
      "label": "02 · Integrate",
      "role": "Service",
      "detail": "Keep service interfaces separate from presentation."
    },
    {
      "id": "stage-3",
      "label": "03 · Manage",
      "role": "Administration",
      "detail": "Maintain content and access boundaries."
    }
  ],
  "eidavyr": [
    {
      "id": "stage-1",
      "label": "01 · Operators",
      "role": "Basis",
      "detail": "Test composable parameter operators."
    },
    {
      "id": "stage-2",
      "label": "02 · Writer",
      "role": "Program",
      "detail": "Learn a bounded writer under matched controls."
    },
    {
      "id": "stage-3",
      "label": "03 · Evaluate",
      "role": "Gate",
      "detail": "Compare against exact and language-model controls."
    }
  ],
  "agyva": [
    {
      "id": "stage-1",
      "label": "01 · Profile",
      "role": "Local state",
      "detail": "Represent existing CLI profiles."
    },
    {
      "id": "stage-2",
      "label": "02 · Vault",
      "role": "Protection",
      "detail": "Protect credentials and keep recovery checkpoints."
    },
    {
      "id": "stage-3",
      "label": "03 · Observe",
      "role": "Quota",
      "detail": "Show configuration and quota state within service limits."
    }
  ],
  "khmer-decision-lab": [
    {
      "id": "stage-1",
      "label": "01 · Encode",
      "role": "Khmer text",
      "detail": "Represent input and candidate answers."
    },
    {
      "id": "stage-2",
      "label": "02 · Score",
      "role": "Candidates",
      "detail": "Compare task heads and scoring."
    },
    {
      "id": "stage-3",
      "label": "03 · Evaluate",
      "role": "Transfer",
      "detail": "Measure calibration and transfer against specialist controls."
    }
  ]
};
