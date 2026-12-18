import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "367",
  "slug": "sal-renewal-90day-save-playbook",
  "title": "90-Day Proactive Renewal Management and At-Risk Account Save Plans",
  "description": "Establishes a disciplined 90-day renewal pipeline cadence and structured executive save plans for at-risk accounts to protect Gross and Net Revenue Retention.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Contract & Notice Metadata",
      "detail": "Renewal date, current ARR, uplift/price-cap clauses, and opt-out notice deadline."
    },
    {
      "field": "Health & Usage Snapshot",
      "detail": "Current health score, adoption trend, open escalations, and Champion status."
    },
    {
      "field": "Value Realization Evidence",
      "detail": "Quantified outcomes achieved since last renewal or onboarding."
    },
    {
      "field": "Commercial Save Levers",
      "detail": "Approved retention options (phased seats, temporary bridge, executive sponsorship)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Run T-90 Renewal Audit and Risk Classification",
      "actions": [
        "Inspect every account at T-90 (T-120 for enterprise) for health score, sponsor stability, and contract notice terms.",
        "Classify each renewal into Secure (Auto/Low Risk), Growth Opportunity, or At-Risk (Save Plan Required)."
      ]
    },
    {
      "stepTitle": "Deliver Value Recap and Confirm Renewal Process (T-75)",
      "actions": [
        "Present realized ROI and verify whether any procurement, legal, or budget changes affect this year's renewal.",
        "Confirm the exact approver and PO timeline required ahead of the notice deadline."
      ]
    },
    {
      "stepTitle": "Execute Structured Save Plan for At-Risk Accounts",
      "actions": [
        "Diagnose the root cause of churn risk (Unmet Value, Budget Cut, Sponsor Loss, Product Gap, Competitor).",
        "Assign an Executive Sponsor, launch a 30-day targeted remediation sprint with weekly check-ins, and document progress."
      ]
    },
    {
      "stepTitle": "Negotiate Commercial Save Options Only After Value Plan",
      "actions": [
        "If budget contraction is real, offer right-sized seat tiers or a 6-month bridge with clear expansion triggers.",
        "Require multi-year commitment or case-study/reference participation in exchange for any price protection."
      ]
    },
    {
      "stepTitle": "Close Renewal On Time and Conduct Post-Mortem on Losses",
      "actions": [
        "Secure signed renewal paperwork or confirmed auto-renewal before expiration to avoid month-to-month leakage.",
        "Run an objective churn post-mortem on every lost logo to feed Product, Sales, and CS improvements."
      ]
    }
  ],
  "rules": [
    "T-90 Gate: 100% of upcoming renewals must have verified risk status and procurement owner logged by T-90 days.",
    "Gross Revenue Retention (GRR) = (Starting ARR - Contraction - Churn) / Starting ARR (capped at 100%).",
    "At-Risk Save Escalation: Any Red account > $25k ARR within 120 days of renewal triggers mandatory VP/Exec Sponsor pairing."
  ],
  "pitfalls": [
    "Assuming an auto-renewal clause guarantees retention without checking customer satisfaction or usage.",
    "Offering panic 30% discounts on T-5 days without fixing the underlying adoption failure.",
    "Allowing contracts to lapse into grace periods without invoicing or formal extension."
  ],
  "checklist": [
    "90-day rolling renewal forecast classified by Secure, Expand, and At-Risk.",
    "Value realization summary and confirmed procurement timeline per account.",
    "Written 30-day Save Plan with Executive Sponsor and remediation milestones for Red accounts.",
    "Structured churn post-mortem log for any non-renewed contracts."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
