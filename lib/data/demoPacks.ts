import {
  ExplanationStyle,
  PrepDepth,
  PrepKit,
  PrepSession,
  VivaProgress
} from "@/types/labready";

export const ENGINEERING_SUBJECTS = [
  "Basic Electrical Engineering",
  "Engineering Chemistry",
  "Engineering Physics",
  "Engineering Mechanics",
  "Electronic Devices & Circuits",
  "Data Structures & Algorithms",
  "Strength of Materials",
  "Fluid Mechanics"
];

export const EXPLANATION_STYLE_OPTIONS: {
  value: ExplanationStyle;
  label: string;
  description: string;
}[] = [
  {
    value: "simple-english",
    label: "Simple English",
    description: "Clear, everyday words focused on understanding quickly before the lab."
  },
  {
    value: "detailed-english",
    label: "Detailed English",
    description: "In-depth engineering terminology and formal explanations for viva depth."
  },
  {
    value: "tamil-english",
    label: "Tamil-English Conversational",
    description: "Friendly Tanglish-style intuition mixed with accurate English technical terms."
  }
];

export const PREP_DEPTH_OPTIONS: {
  value: PrepDepth;
  label: string;
  description: string;
}[] = [
  {
    value: "quick-revision",
    label: "Quick Revision",
    description: "High-yield overview, key formulas, and 4 focused viva questions."
  },
  {
    value: "complete-prep",
    label: "Complete Preparation",
    description: "Full 7-section lab kit with apparatus, step checks, and 6 tiered viva questions."
  }
];

function emptyVivaProgress(): VivaProgress {
  return {
    completedQuestionIds: [],
    missedQuestionIds: [],
    attemptsByQuestion: {}
  };
}

export const SAMPLE_DEMO_SESSIONS: PrepSession[] = [
  {
    id: "demo-ohms-law",
    title: "Ohm's Law & Series-Parallel Resistance",
    subject: "Basic Electrical Engineering",
    experimentName: "Verification of Ohm's Law and Equivalent Resistance",
    sourceType: "demo",
    sourceName: "BEE_Lab_Manual_Unit1.pdf (Sample)",
    pageCount: 4,
    explanationStyle: "simple-english",
    prepDepth: "complete-prep",
    isDemoData: true,
    completed: false,
    createdAt: "2026-12-01T10:15:00.000Z",
    updatedAt: "2026-12-02T09:30:00.000Z",
    vivaProgress: {
      completedQuestionIds: ["ohm-v1", "ohm-v2"],
      missedQuestionIds: ["ohm-v3"],
      attemptsByQuestion: {
        "ohm-v1": {
          studentAnswer:
            "At constant temperature, current through a conductor is directly proportional to potential difference across its ends.",
          attemptsCount: 1,
          evaluation: {
            outcome: "correct",
            correctPoints: [
              "Mentioned constant temperature condition",
              "Stated direct proportionality between current and voltage"
            ],
            missingPoints: [],
            betterAnswer:
              "Ohm's law states that at constant temperature and physical conditions, the current flowing through a metallic conductor is directly proportional to the potential difference applied across its ends (V = I × R).",
            sourcePage: 1,
            sourceVerified: true,
            evaluatedAt: "2026-12-02T09:20:00.000Z"
          }
        },
        "ohm-v3": {
          studentAnswer: "Ammeter is connected across the resistor.",
          attemptsCount: 1,
          evaluation: {
            outcome: "missed",
            correctPoints: [],
            missingPoints: [
              "Ammeter must be connected in series, not parallel",
              "Low internal resistance prevents voltage drop across the ammeter"
            ],
            betterAnswer:
              "An ammeter has very low internal resistance and must be connected in series so all circuit current passes through it without altering circuit current. Connecting it in parallel can short-circuit the branch.",
            sourcePage: 2,
            sourceVerified: true,
            evaluatedAt: "2026-12-02T09:30:00.000Z"
          }
        }
      }
    },
    kit: {
      overview: {
        whatIsIt:
          "This experiment tests how electric current (I) changes when voltage (V) is varied across a fixed resistor, and verifies how total resistance behaves when resistors are wired in series or parallel.",
        whyPerformed:
          "To confirm linear V-I behavior in ohmic conductors and learn safe breadboard/rheostat wiring with an ammeter and voltmeter before building complex circuits.",
        basicConcept:
          "Resistance opposes current flow. In series, resistances add up (R_eq = R1 + R2); in parallel, total resistance drops because current splits across multiple paths.",
        citations: [
          {
            id: "cit-ohm-ov-1",
            pageNumber: 1,
            snippet:
              "Aim: To verify Ohm's law for a metallic conductor and determine equivalent resistance in series and parallel combinations.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        ]
      },
      concepts: [
        {
          id: "ohm-c1",
          term: "Ohmic Conductor",
          explanation:
            "A component whose V-I graph is a straight line passing through the origin when temperature stays constant.",
          example: "Standard carbon-film or wire-wound resistors used on a lab bench.",
          citation: {
            id: "cit-ohm-c1",
            pageNumber: 1,
            snippet:
              "A plot of V versus I yields a straight line passing through the origin, confirming constant resistance.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "ohm-c2",
          term: "Rheostat as Potential Divider / Current Limiter",
          explanation:
            "A variable wire-wound resistor whose sliding jockey adjusts circuit current smoothly so you can take multiple V and I readings.",
          example: "Sliding the rheostat knob to step current from 0.1 A to 0.5 A.",
          citation: {
            id: "cit-ohm-c2",
            pageNumber: 2,
            snippet:
              "Adjust the rheostat slider gradually to obtain at least five distinct sets of voltmeter and ammeter readings.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          id: "ohm-c3",
          term: "Heating Drift (AI Study Note)",
          explanation:
            "If high current flows for too long, the wire warms up and resistance rises slightly, curving the V-I line.",
          example: "Switching off the DC supply between readings keeps temperature steady.",
          citation: {
            id: "cit-ohm-c3",
            pageNumber: null,
            snippet: "Not found in your uploaded material.",
            verified: false,
            isAiElaboration: true,
            statusNote: "General lab intuition (not explicitly stated in manual)"
          }
        }
      ],
      apparatus: [
        {
          id: "ohm-a1",
          name: "DC Regulated Power Supply (0–30 V)",
          purpose: "Provides steady adjustable DC voltage.",
          inSource: true,
          citation: {
            id: "cit-ohm-a1",
            pageNumber: 1,
            snippet: "Apparatus: DC power supply (0-30 V), DC ammeter (0-1 A), DC voltmeter (0-10 V).",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "ohm-a2",
          name: "DC Ammeter (0–1 A) & DC Voltmeter (0–10 V)",
          purpose: "Measure branch current (in series) and potential drop (in parallel).",
          inSource: true,
          citation: {
            id: "cit-ohm-a2",
            pageNumber: 1,
            snippet: "DC ammeter (0-1 A), DC voltmeter (0-10 V), rheostat, standard resistors, connecting wires.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "ohm-a3",
          name: "Standard Carbon Resistors (10 Ω, 22 Ω) & Rheostat",
          purpose: "Test resistors and current control element.",
          inSource: true,
          citation: {
            id: "cit-ohm-a3",
            pageNumber: 2,
            snippet: "Use two known resistors R1 and R2 for series and parallel verification.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        }
      ],
      procedure: [
        {
          stepNumber: 1,
          instruction: "Check zero error on both the DC ammeter and DC voltmeter before powering on.",
          sourceSupported: true,
          citation: {
            id: "cit-ohm-p1",
            pageNumber: 2,
            snippet: "Inspect meters for zero error before closing the switch.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          stepNumber: 2,
          instruction: "Connect the DC supply, key, rheostat, resistor, and ammeter in series; connect the voltmeter in parallel across the resistor.",
          sourceSupported: true,
          citation: {
            id: "cit-ohm-p2",
            pageNumber: 2,
            snippet: "Connect the ammeter in series with the load resistor and the voltmeter across its terminals.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          stepNumber: 3,
          instruction: "Close the switch, vary the rheostat in small steps, and record 5 pairs of V and I readings.",
          sourceSupported: true,
          citation: {
            id: "cit-ohm-p3",
            pageNumber: 2,
            snippet: "Adjust the rheostat slider gradually to obtain at least five distinct sets of voltmeter and ammeter readings.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          stepNumber: 4,
          instruction: "Exact color-band tolerance table for your bench resistors is not printed in the manual—verify resistor values with a multimeter if unsure.",
          sourceSupported: false,
          note: "Not found in your uploaded material.",
          citation: {
            id: "cit-ohm-p4",
            pageNumber: null,
            snippet: "Not found in your uploaded material.",
            verified: false,
            isAiElaboration: true,
            statusNote: "Missing detail flagged transparently"
          }
        }
      ],
      formulas: [
        {
          id: "ohm-f1",
          title: "Ohm's Law",
          expression: "R = V / I",
          symbols: [
            { symbol: "V", meaning: "Potential difference across the resistor" },
            { symbol: "I", meaning: "Current flowing through the resistor" },
            { symbol: "R", meaning: "Resistance of the conductor" }
          ],
          units: "V in Volts (V), I in Amperes (A), R in Ohms (Ω)",
          citation: {
            id: "cit-ohm-f1",
            pageNumber: 3,
            snippet: "Formula: R = V / I (in Ohms).",
            verified: true,
            statusNote: "Verified against sample manual page 3"
          }
        },
        {
          id: "ohm-f2",
          title: "Series & Parallel Equivalent Resistance",
          expression: "R_series = R1 + R2   |   1 / R_parallel = (1 / R1) + (1 / R2)",
          symbols: [
            { symbol: "R1, R2", meaning: "Individual resistor values" },
            { symbol: "R_series", meaning: "Total resistance in series" },
            { symbol: "R_parallel", meaning: "Total resistance in parallel" }
          ],
          units: "Ohms (Ω)",
          citation: {
            id: "cit-ohm-f2",
            pageNumber: 3,
            snippet: "For series: Rs = R1 + R2; for parallel: 1/Rp = 1/R1 + 1/R2.",
            verified: true,
            statusNote: "Verified against sample manual page 3"
          }
        }
      ],
      importantPoints: {
        frequentlyConfused: [
          "Ammeter goes in SERIES (low resistance); Voltmeter goes in PARALLEL (high resistance).",
          "Slope of V (y-axis) vs I (x-axis) equals R, whereas slope of I vs V equals 1/R."
        ],
        commonMistakes: [
          "Reversing DC polarity (+ and -) on analog meters, pushing the needle backward.",
          "Leaving the power supply ON continuously between trials, heating the resistor."
        ],
        keyTakeaways: [
          "Always verify meter range and zero error before closing the circuit switch.",
          "In parallel combinations, equivalent resistance is always smaller than the smallest individual resistor."
        ]
      },
      vivaQuestions: [
        {
          id: "ohm-v1",
          difficulty: "basic",
          topicTag: "Ohm's Law Statement",
          question: "State Ohm's law and the essential physical condition required for it to hold.",
          hint: "Think about what happens to a conductor's resistance if its temperature changes.",
          modelAnswer:
            "At constant temperature and physical conditions, the current flowing through a metallic conductor is directly proportional to the potential difference across its ends (V = I × R).",
          keyPoints: ["constant temperature", "directly proportional", "current", "potential difference"],
          citation: {
            id: "cit-ohm-v1",
            pageNumber: 1,
            snippet: "At constant temperature, current through a conductor is directly proportional to potential difference.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "ohm-v2",
          difficulty: "intermediate",
          topicTag: "V-I Graph Slope",
          question: "If you plot Voltage (V) on the Y-axis and Current (I) on the X-axis, what does the slope represent?",
          hint: "Slope = ΔY / ΔX.",
          modelAnswer:
            "The slope ΔV / ΔI represents the electrical resistance R of the conductor in Ohms.",
          keyPoints: ["slope", "resistance", "V divided by I"],
          citation: {
            id: "cit-ohm-v2",
            pageNumber: 3,
            snippet: "The slope of the V versus I graph gives the resistance R.",
            verified: true,
            statusNote: "Verified against sample manual page 3"
          }
        },
        {
          id: "ohm-v3",
          difficulty: "conceptual",
          topicTag: "Ammeter vs Voltmeter Connection",
          question: "Why must an ammeter always be connected in series, and what happens if you connect it in parallel?",
          hint: "Consider the internal resistance of an ideal ammeter.",
          modelAnswer:
            "An ammeter has very low internal resistance so it doesn't drop voltage when measuring current in series. Connecting it in parallel creates a near short-circuit path and can damage the meter or blow a fuse.",
          keyPoints: ["series", "low internal resistance", "short circuit", "damage"],
          citation: {
            id: "cit-ohm-v3",
            pageNumber: 2,
            snippet: "Connect the ammeter in series with the load resistor and the voltmeter across its terminals.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          id: "ohm-v4",
          difficulty: "application",
          topicTag: "Parallel Resistance Logic",
          question: "Two resistors of 10 Ω and 22 Ω are connected in parallel. Without calculating exactly, will the equivalent resistance be greater than 22 Ω or less than 10 Ω?",
          hint: "Adding a parallel branch gives current an extra path.",
          modelAnswer:
            "It will be less than 10 Ω (specifically around 6.88 Ω), because parallel branches reduce overall opposition to current flow.",
          keyPoints: ["less than 10", "smaller than smallest", "parallel"],
          citation: {
            id: "cit-ohm-v4",
            pageNumber: 3,
            snippet: "for parallel: 1/Rp = 1/R1 + 1/R2.",
            verified: true,
            statusNote: "Verified against sample manual page 3"
          }
        }
      ]
    }
  },
  {
    id: "demo-titration",
    title: "Redox Titration: Oxalic Acid vs KMnO₄",
    subject: "Engineering Chemistry",
    experimentName: "Estimation of Oxalic Acid Using Standard KMnO₄ Solution",
    sourceType: "demo",
    sourceName: "Chem_Lab_Experiment_03.pdf (Sample)",
    pageCount: 3,
    explanationStyle: "tamil-english",
    prepDepth: "quick-revision",
    isDemoData: true,
    completed: true,
    createdAt: "2026-11-28T14:20:00.000Z",
    updatedAt: "2026-11-30T17:10:00.000Z",
    vivaProgress: {
      completedQuestionIds: ["tit-v1", "tit-v2", "tit-v3"],
      missedQuestionIds: [],
      attemptsByQuestion: {}
    },
    kit: {
      overview: {
        whatIsIt:
          "Simple-a sollanum na, KMnO₄ solution use panni unknown oxalic acid concentration-a find panra redox titration experiment idhu.",
        whyPerformed:
          "To determine the exact normality/strength of an oxalic acid solution through volumetric oxidation-reduction analysis.",
        basicConcept:
          "KMnO₄ acts as a self-indicator—purple color disappears as MnO₄⁻ reduces to colorless Mn²⁺ until oxalic acid finishes, after which one extra drop gives a permanent pale pink endpoint.",
        citations: [
          {
            id: "cit-tit-1",
            pageNumber: 1,
            snippet:
              "KMnO4 acts as a self-indicator in acidic medium, turning the solution permanent pale pink at the endpoint.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        ]
      },
      concepts: [
        {
          id: "tit-c1",
          term: "Self-Indicator",
          explanation:
            "Extra indicator chemical (like phenolphthalein) thevai illa; KMnO₄-oda purple color-e endpoint-a kaatum.",
          example: "Pale pink color lasting 30 seconds in the conical flask.",
          citation: {
            id: "cit-tit-c1",
            pageNumber: 1,
            snippet: "No external indicator is needed because KMnO4 serves as its own indicator.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "tit-c2",
          term: "Why Heating to 60–70 °C Matters",
          explanation:
            "Room temperature-la oxalic acid + KMnO₄ reaction romba slow. Warm panna reaction fast-a nadakkum, but boil panna oxalic acid decompose aagidum.",
          example: "Heating the flask until first steam bubbles appear, before starting titration.",
          citation: {
            id: "cit-tit-c2",
            pageNumber: 2,
            snippet: "Warm the oxalic acid mixture with dilute H2SO4 to 60-70 °C prior to titration.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        }
      ],
      apparatus: [
        {
          id: "tit-a1",
          name: "Burette (50 mL) & Pipette (20 mL)",
          purpose: "Burette holds KMnO₄; pipette measures fixed volume of oxalic acid.",
          inSource: true,
          citation: {
            id: "cit-tit-a1",
            pageNumber: 1,
            snippet: "Apparatus: 50 mL burette, 20 mL pipette, conical flask, wire gauze, burner.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        }
      ],
      procedure: [
        {
          stepNumber: 1,
          instruction: "Rinse and fill the burette with standard KMnO₄ solution; note the upper meniscus reading because KMnO₄ is dark purple.",
          sourceSupported: true,
          citation: {
            id: "cit-tit-p1",
            pageNumber: 2,
            snippet: "Read the upper meniscus for dark-colored KMnO4 solution in the burette.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          stepNumber: 2,
          instruction: "Pipette 20 mL oxalic acid into a conical flask, add 20 mL dilute H₂SO₄, warm to 60–70 °C, and titrate until permanent pale pink appears.",
          sourceSupported: true,
          citation: {
            id: "cit-tit-p2",
            pageNumber: 2,
            snippet: "Add 20 mL dilute H2SO4, heat to 60-70 °C, and titrate against KMnO4 until a faint permanent pink color persists.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        }
      ],
      formulas: [
        {
          id: "tit-f1",
          title: "Volumetric Normality Equation",
          expression: "N1 × V1 = N2 × V2",
          symbols: [
            { symbol: "N1, V1", meaning: "Normality and volume of KMnO₄ used" },
            { symbol: "N2, V2", meaning: "Normality and pipetted volume of oxalic acid" }
          ],
          units: "Normality in N (eq/L), Volume in mL",
          citation: {
            id: "cit-tit-f1",
            pageNumber: 3,
            snippet: "Calculation: N1 V1 = N2 V2.",
            verified: true,
            statusNote: "Verified against sample manual page 3"
          }
        }
      ],
      importantPoints: {
        frequentlyConfused: [
          "Always use dilute H₂SO₄ for acidification—never HCl (KMnO₄ oxidizes Cl⁻ to Cl₂ gas!) or HNO₃ (already an oxidizing agent)."
        ],
        commonMistakes: [
          "Reading the lower meniscus for dark KMnO₄ instead of the upper meniscus.",
          "Adding KMnO₄ too fast before the flask is warm, creating brown MnO₂ precipitate."
        ],
        keyTakeaways: [
          "Upper meniscus for KMnO₄, 60–70 °C heating, dilute H₂SO₄ medium, permanent pale pink endpoint."
        ]
      },
      vivaQuestions: [
        {
          id: "tit-v1",
          difficulty: "basic",
          topicTag: "Self-Indicator Role",
          question: "Why is no external indicator added during KMnO₄ titration?",
          hint: "Look at the color difference between MnO₄⁻ and Mn²⁺.",
          modelAnswer:
            "KMnO₄ acts as a self-indicator because deep purple MnO₄⁻ reduces to colorless Mn²⁺ during the reaction; the very first excess drop turns the solution pale pink.",
          keyPoints: ["self-indicator", "purple", "colorless", "pale pink"],
          citation: {
            id: "cit-tit-v1",
            pageNumber: 1,
            snippet: "No external indicator is needed because KMnO4 serves as its own indicator.",
            verified: true,
            statusNote: "Verified against sample manual page 1"
          }
        },
        {
          id: "tit-v2",
          difficulty: "intermediate",
          topicTag: "Choice of Acid",
          question: "Why do we add dilute H₂SO₄ instead of HCl in KMnO₄ titration?",
          hint: "Think about what KMnO₄ would do to chloride ions.",
          modelAnswer:
            "KMnO₄ is strong enough to oxidize HCl into chlorine gas, giving an inaccurate higher burette reading. Dilute H₂SO₄ provides H⁺ ions without reacting with KMnO₄.",
          keyPoints: ["oxidize HCl", "chlorine", "inaccurate", "H2SO4"],
          citation: {
            id: "cit-tit-v2",
            pageNumber: 2,
            snippet: "Acidify with dilute H2SO4 only; HCl reacts with KMnO4.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        },
        {
          id: "tit-v3",
          difficulty: "conceptual",
          topicTag: "Heating Temperature",
          question: "What happens if the oxalic acid flask is NOT heated before titration, or if it is boiled above 80 °C?",
          hint: "Consider reaction rate at room temperature vs decomposition at boiling.",
          modelAnswer:
            "At room temperature the reaction is very slow and brown MnO₂ may form; if boiled above 80 °C, oxalic acid starts decomposing. Keeping it at 60–70 °C ensures clean, fast reaction.",
          keyPoints: ["slow at room temperature", "60-70", "decompose"],
          citation: {
            id: "cit-tit-v3",
            pageNumber: 2,
            snippet: "Warm the oxalic acid mixture with dilute H2SO4 to 60-70 °C prior to titration.",
            verified: true,
            statusNote: "Verified against sample manual page 2"
          }
        }
      ]
    }
  }
];

export function buildDemoPrepKit(params: {
  subject: string;
  experimentName: string;
  sourceName: string;
  notesPreview: string;
  explanationStyle: ExplanationStyle;
  prepDepth: PrepDepth;
}): PrepKit {
  const { subject, experimentName, sourceName, notesPreview, explanationStyle, prepDepth } = params;
  const excerpt =
    notesPreview.trim().slice(0, 140) ||
    `Experiment manual reference for ${experimentName} (${sourceName}).`;

  const stylePrefix =
    explanationStyle === "tamil-english"
      ? "Easy Tanglish summary: "
      : explanationStyle === "detailed-english"
        ? "Detailed engineering overview: "
        : "Simple explanation: ";

  const kit: PrepKit = {
    overview: {
      whatIsIt: `${stylePrefix}This preparation pack covers "${experimentName}" in ${subject}. In Milestone 1 demo mode, sections are structured from your entered topic and notes preview to demonstrate the complete LabReady workflow.`,
      whyPerformed: `Performed in ${subject} practicals to connect theoretical principles with hands-on laboratory measurement, error observation, and viva defense.`,
      basicConcept: `Focuses on identifying independent vs. measured variables, safe instrument setup, and verifying theoretical relationships against recorded lab readings.`,
      citations: [
        {
          id: "cit-custom-1",
          pageNumber: 1,
          snippet: excerpt,
          verified: notesPreview.trim().length > 0,
          statusNote:
            notesPreview.trim().length > 0
              ? "Matched from your pasted notes preview (Demo check)"
              : "Demo placeholder — live PDF page citation runs in Milestones 2 & 3"
        }
      ]
    },
    concepts: [
      {
        id: "gen-c1",
        term: `Core Principle of ${experimentName}`,
        explanation:
          explanationStyle === "tamil-english"
            ? `${experimentName}-la main idea enna-na, input parameter change pannumpodhu output eppadi respond aagudhu nu measure panradhu dhaan.`
            : `Explains the governing relationship behind ${experimentName} and why controlled test conditions matter during the practical.`,
        example: `Recording at least 4–5 steady observations across the operating range.`,
        citation: {
          id: "cit-gen-c1",
          pageNumber: 1,
          snippet: excerpt,
          verified: notesPreview.trim().length > 0,
          statusNote:
            notesPreview.trim().length > 0
              ? "Referenced from input notes (Demo)"
              : "Demo preview — page-by-page PDF verification enabled in Milestone 2"
        }
      },
      {
        id: "gen-c2",
        term: "Zero Error & Calibration Check",
        explanation:
          "Checking whether your measuring instrument reads exactly zero before applying any load, voltage, or reagent.",
        example: "Noting initial burette level or meter pointer offset before starting trial 1.",
        citation: {
          id: "cit-gen-c2",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "General laboratory best practice (AI study note)"
        }
      }
    ],
    apparatus: [
      {
        id: "gen-a1",
        name: `Primary Bench Setup for ${experimentName}`,
        purpose: "Standard apparatus listed in your lab manual for this experiment.",
        inSource: true,
        citation: {
          id: "cit-gen-a1",
          pageNumber: 1,
          snippet: `Source provided: ${sourceName}`,
          verified: false,
          statusNote: "Milestone 1 demo mode — automatic apparatus extraction arrives in Milestone 3"
        }
      }
    ],
    procedure: [
      {
        stepNumber: 1,
        instruction: `Inspect apparatus and note initial readings/least count before starting ${experimentName}.`,
        sourceSupported: true,
        citation: {
          id: "cit-gen-p1",
          pageNumber: 1,
          snippet: excerpt,
          verified: false,
          statusNote: "Demo workflow step"
        }
      },
      {
        stepNumber: 2,
        instruction: "Take steady observations across multiple intervals and verify units at every step.",
        sourceSupported: true,
        citation: {
          id: "cit-gen-p2",
          pageNumber: 2,
          snippet: "Demo procedure step — exact page snippets appear once PDF.js + Gemini are connected.",
          verified: false,
          statusNote: "Demo workflow step"
        }
      },
      {
        stepNumber: 3,
        instruction: "Specific brand model or bench serial tolerances were not found in your uploaded material.",
        sourceSupported: false,
        note: "Not found in your uploaded material.",
        citation: {
          id: "cit-gen-p3",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "Transparent missing-info marker"
        }
      }
    ],
    formulas: [
      {
        id: "gen-f1",
        title: `${experimentName} Governing Relation`,
        expression: "Measured Output = f(Controlled Input, System Constant)",
        symbols: [
          { symbol: "Input", meaning: "Independent variable adjusted during trial" },
          { symbol: "Output", meaning: "Dependent quantity recorded from instrument" }
        ],
        units: "Verify SI units matching your lab manual table",
        citation: {
          id: "cit-gen-f1",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "Demo placeholder formula — Milestone 3 extracts exact equations from your PDF"
        }
      }
    ],
    importantPoints: {
      frequentlyConfused: [
        "Least count (smallest measurable division) vs. full-scale range of an instrument.",
        "Theoretical expected value vs. practical observed value due to systematic errors."
      ],
      commonMistakes: [
        "Forgetting to convert millimeter/milliamp readings into SI units before plotting.",
        "Skipping the zero-error check before recording Trial 1."
      ],
      keyTakeaways: [
        `Know the exact aim, governing principle, and units for ${experimentName} before entering the lab.`
      ]
    },
    vivaQuestions: [
      {
        id: "gen-v1",
        difficulty: "basic",
        topicTag: "Experiment Aim",
        question: `In one or two sentences, what is the main objective of "${experimentName}"?`,
        hint: "Mention what quantity you are verifying or measuring and under what conditions.",
        modelAnswer: `The objective of ${experimentName} in ${subject} is to experimentally verify the governing relationship between input and output quantities and observe practical accuracy against theory.`,
        keyPoints: ["objective", "verify", "measure", "relationship"],
        citation: {
          id: "cit-gen-v1",
          pageNumber: 1,
          snippet: excerpt,
          verified: false,
          statusNote: "Demo viva question"
        }
      },
      {
        id: "gen-v2",
        difficulty: "intermediate",
        topicTag: "Precautions & Errors",
        question: `What are two precautions you must follow while taking readings in "${experimentName}"?`,
        hint: "Think about zero error, parallax error, and steady conditions.",
        modelAnswer:
          "Check instruments for zero error before starting, read scales vertically to avoid parallax error, and keep external conditions steady between trials.",
        keyPoints: ["zero error", "parallax", "steady", "precaution"],
        citation: {
          id: "cit-gen-v2",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "General lab precaution question"
        }
      },
      {
        id: "gen-v3",
        difficulty: "conceptual",
        topicTag: "Least Count",
        question: "What is 'least count' of a measuring instrument, and why do examiners ask for it in viva?",
        hint: "It tells you the smallest change your instrument can actually detect.",
        modelAnswer:
          "Least count is the smallest value an instrument can measure accurately (one main-scale or dial division). Examiners ask for it because it determines the precision and uncertainty of your observations.",
        keyPoints: ["smallest", "measure", "precision", "division"],
        citation: {
          id: "cit-gen-v3",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "Core practical viva concept"
        }
      },
      {
        id: "gen-v4",
        difficulty: "application",
        topicTag: "Result Deviation",
        question: "If your practical result differs by 6% from the theoretical value, how would you explain it to the examiner?",
        hint: "Distinguish between human parallax, instrument calibration, and environmental factors.",
        modelAnswer:
          "I would explain systematic factors such as contact/lead losses, instrument calibration tolerance, parallax reading error, or temperature drift—rather than guessing or altering readings.",
        keyPoints: ["systematic", "calibration", "parallax", "tolerance"],
        citation: {
          id: "cit-gen-v4",
          pageNumber: null,
          snippet: "Not found in your uploaded material.",
          verified: false,
          isAiElaboration: true,
          statusNote: "Application viva reasoning"
        }
      }
    ]
  };

  if (prepDepth === "complete-prep") {
    kit.vivaQuestions.push({
      id: "gen-v5",
      difficulty: "application",
      topicTag: "Unit Consistency",
      question: "Why is converting all observed values to consistent SI units required before substituting into formulas?",
      hint: "Consider mixing cm with meters or mA with A.",
      modelAnswer:
        "Mixing prefixes like mA and A or cm and m shifts the calculated answer by powers of 10 or 1000, producing invalid experimental conclusions.",
      keyPoints: ["SI units", "powers of 10", "consistent", "error"],
      citation: {
        id: "cit-gen-v5",
        pageNumber: null,
        snippet: "Not found in your uploaded material.",
        verified: false,
        isAiElaboration: true,
        statusNote: "Complete Preparation bonus question"
      }
    });
  }

  return kit;
}

export function createNewDemoSession(params: {
  subject: string;
  experimentName: string;
  sourceType: "pdf" | "notes";
  sourceName: string;
  notesPreview: string;
  explanationStyle: ExplanationStyle;
  prepDepth: PrepDepth;
}): PrepSession {
  const now = new Date().toISOString();
  return {
    id: `prep-${Date.now()}`,
    title: params.experimentName.trim(),
    subject: params.subject.trim(),
    experimentName: params.experimentName.trim(),
    sourceType: params.sourceType,
    sourceName: params.sourceName,
    sourcePreview: params.notesPreview.trim().slice(0, 500),
    pageCount: params.sourceType === "pdf" ? 3 : 1,
    explanationStyle: params.explanationStyle,
    prepDepth: params.prepDepth,
    isDemoData: true,
    completed: false,
    createdAt: now,
    updatedAt: now,
    kit: buildDemoPrepKit(params),
    vivaProgress: emptyVivaProgress()
  };
}
