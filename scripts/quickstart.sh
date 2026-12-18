#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="367"
SKILL_SLUG="sal-renewal-90day-save-playbook"
REPO_URL="https://github.com/vbc-official/sal-renewal-90day-save-playbook.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Contract & Notice Metadata" "Renewal date, current ARR, uplift/price-cap clauses, and opt-out notice deadline."
  printf '  - %s: %s\n' "Health & Usage Snapshot" "Current health score, adoption trend, open escalations, and Champion status."
  printf '  - %s: %s\n' "Value Realization Evidence" "Quantified outcomes achieved since last renewal or onboarding."
  printf '  - %s: %s\n' "Commercial Save Levers" "Approved retention options (phased seats, temporary bridge, executive sponsorship)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 90-day rolling renewal forecast classified by Secure, Expand, and At-Risk."
  printf '%s\n' "2. [ ] Value realization summary and confirmed procurement timeline per account."
  printf '%s\n' "3. [ ] Written 30-day Save Plan with Executive Sponsor and remediation milestones for Red accounts."
  printf '%s\n' "4. [ ] Structured churn post-mortem log for any non-renewed contracts."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
