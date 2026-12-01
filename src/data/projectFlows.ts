/** Conceptual module boundaries, not execution traces. */
export const projectFlows = {
  "fintech-ocr": [
    {
      "id": "stage-1",
      "label": "01 · Find text",
      "role": "Page analysis",
      "detail": "Correct orientation and identify text regions, columns and tables."
    },
    {
      "id": "stage-2",
      "label": "02 · Read text",
      "role": "Recognition",
      "detail": "A selected neural network predicts the characters in each text line."
    },
    {
      "id": "stage-3",
      "label": "03 · Build a document",
      "role": "Structure and export",
      "detail": "Reconstruct relationships and produce editable text or structured data."
    }
  ],
  "ocr-foundry": [
    {
      "id": "stage-1",
      "label": "01 · Create images",
      "role": "Rendering",
      "detail": "Shape licensed Khmer and English text while preserving the reference."
    },
    {
      "id": "stage-2",
      "label": "02 · Simulate capture",
      "role": "Data variation",
      "detail": "Apply controlled transformations and record the source, font and seed."
    },
    {
      "id": "stage-3",
      "label": "03 · Evaluate predictions",
      "role": "Independent scoring",
      "detail": "Keep benchmark references separate from training."
    }
  ],
  "murmur": [
    {
      "id": "stage-1",
      "label": "01 · Inspect failure",
      "role": "Debugger",
      "detail": "One agent sees the buggy code and diagnostic output."
    },
    {
      "id": "stage-2",
      "label": "02 · Transfer evidence",
      "role": "2,048-byte limit",
      "detail": "Validate a short diagnosis or compare against code alone."
    },
    {
      "id": "stage-3",
      "label": "03 · Verify repair",
      "role": "Isolated fixer",
      "detail": "A second agent proposes a patch; hidden tests determine whether it works."
    }
  ],
  "pmm": [
    {
      "id": "stage-1",
      "label": "01 · Observe a sequence",
      "role": "Text input",
      "detail": "Compare small models predicting UTF-8 bytes under matched training exposure."
    },
    {
      "id": "stage-2",
      "label": "02 · Retain information",
      "role": "Fixed-size state",
      "detail": "Test ordinary recurrence and explicit memory at equal storage budgets."
    },
    {
      "id": "stage-3",
      "label": "03 · Check the task",
      "role": "Measured outcome",
      "detail": "Score prediction; the active coding track independently tests bounded code edits."
    }
  ],
  "kanade": [
    {
      "id": "stage-1",
      "label": "01 · Observe activity",
      "role": "Desktop events",
      "detail": "Receive media, notification, timer and system events."
    },
    {
      "id": "stage-2",
      "label": "02 · Adapt the island",
      "role": "Interface state",
      "detail": "Present a relevant activity or open an interactive surface."
    },
    {
      "id": "stage-3",
      "label": "03 · Draw on change",
      "role": "Native graphics",
      "detail": "Update the Wayland surface through Vulkan when content changes."
    }
  ],
  "khmer-asr": [
    {
      "id": "stage-1",
      "label": "01 · Analyze audio",
      "role": "Signal features",
      "detail": "Convert waveform samples into time-frequency features."
    },
    {
      "id": "stage-2",
      "label": "02 · Model speech",
      "role": "Candidate encoder",
      "detail": "Compare compact acoustic encoders and text units."
    },
    {
      "id": "stage-3",
      "label": "03 · Produce text",
      "role": "Decode and evaluate",
      "detail": "Predict normalized text; measure real-speech errors before claiming usability."
    }
  ],
  "khmer-tts": [
    {
      "id": "stage-1",
      "label": "01 · Interpret text",
      "role": "Pronunciation",
      "detail": "Normalize words, clusters, pauses and pronunciation."
    },
    {
      "id": "stage-2",
      "label": "02 · Predict sound",
      "role": "Acoustic model",
      "detail": "Estimate durations and mel features; current intelligibility is insufficient."
    },
    {
      "id": "stage-3",
      "label": "03 · Generate waveform",
      "role": "Vocoder",
      "detail": "Convert acoustic features into audio and evaluate through listening."
    }
  ],
  "ftc-struct": [
    {
      "id": "stage-1",
      "label": "01 · Layout",
      "role": "Regions and labels",
      "detail": "Use page geometry and visual evidence to identify content regions."
    },
    {
      "id": "stage-2",
      "label": "02 · Table",
      "role": "Cell relationships",
      "detail": "Reconstruct rows and columns; the current model misses its target."
    },
    {
      "id": "stage-3",
      "label": "03 · Order",
      "role": "Reading sequence",
      "detail": "Compare learned scoring with geometric rules using explicit direction information."
    }
  ],
  "quintet": [
    {
      "id": "stage-1",
      "label": "01 · Define task",
      "role": "Coordinator",
      "detail": "State the desired outcome and assign distinct responsibilities."
    },
    {
      "id": "stage-2",
      "label": "02 · Delegate",
      "role": "Specialized agents",
      "detail": "Investigate and edit in separately owned workstreams."
    },
    {
      "id": "stage-3",
      "label": "03 · Check result",
      "role": "Independent verification",
      "detail": "Review actual changes and validate their combined outcome."
    }
  ],
  "khmerocr-portal": [
    {
      "id": "stage-1",
      "label": "01 · Upload",
      "role": "Document job",
      "detail": "Submit a document and follow processing."
    },
    {
      "id": "stage-2",
      "label": "02 · Review",
      "role": "Human correction",
      "detail": "Inspect recognized text and fix mistakes."
    },
    {
      "id": "stage-3",
      "label": "03 · Export",
      "role": "Reviewed output",
      "detail": "Preserve corrections in the exported document."
    }
  ],
  "ai-portal": [
    {
      "id": "stage-1",
      "label": "01 · Discover",
      "role": "User experience",
      "detail": "Organize access to AI services and resources."
    },
    {
      "id": "stage-2",
      "label": "02 · Integrate",
      "role": "Application boundary",
      "detail": "Connect services without coupling them to every screen."
    },
    {
      "id": "stage-3",
      "label": "03 · Manage",
      "role": "Administration",
      "detail": "Maintain content and access rules."
    }
  ],
  "eidavyr": [
    {
      "id": "stage-1",
      "label": "01 · Define changes",
      "role": "Mathematical operators",
      "detail": "Verify how small parameter transformations compose and reverse."
    },
    {
      "id": "stage-2",
      "label": "02 · Learn a writer",
      "role": "Research mechanism",
      "detail": "Test whether a model can select useful transformations."
    },
    {
      "id": "stage-3",
      "label": "03 · Challenge result",
      "role": "Strong baseline",
      "detail": "Compare with exact lookup and statistical prediction before scaling."
    }
  ],
  "agyva": [
    {
      "id": "stage-1",
      "label": "01 · Observe profiles",
      "role": "Local configuration",
      "detail": "Make existing settings and usage observations inspectable."
    },
    {
      "id": "stage-2",
      "label": "02 · Protect state",
      "role": "Local vault",
      "detail": "Protect credentials and retain recovery checkpoints."
    },
    {
      "id": "stage-3",
      "label": "03 · Show limits",
      "role": "Dashboard",
      "detail": "Represent cached data and service restrictions accurately."
    }
  ],
  "khmer-decision-lab": [
    {
      "id": "stage-1",
      "label": "01 · Represent input",
      "role": "Khmer text",
      "detail": "Encode text and available answer choices."
    },
    {
      "id": "stage-2",
      "label": "02 · Score options",
      "role": "Decision model",
      "detail": "Estimate which candidate best matches the input."
    },
    {
      "id": "stage-3",
      "label": "03 · Test transfer",
      "role": "Held-out evaluation",
      "detail": "Compare accuracy and confidence with task-specialist models."
    }
  ]
};
