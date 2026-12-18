#!/usr/bin/env python3
"""Python runner and input validator for sal-renewal-90day-save-playbook."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
