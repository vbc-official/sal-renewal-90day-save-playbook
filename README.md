# 90-Day Proactive Renewal Management and At-Risk Account Save Plans (Quy trình gia hạn hợp đồng 90 ngày và kế hoạch cứu tài khoản rủi ro)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-renewal-90day-save-playbook` | **License:** MIT

- **EN:** Establishes a disciplined 90-day renewal pipeline cadence and structured executive save plans for at-risk accounts to protect Gross and Net Revenue Retention.
- **VI:** **Quy trình gia hạn hợp đồng 90 ngày và kế hoạch cứu tài khoản rủi ro** - Thiết lập nhịp vận hành pipeline gia hạn trước 90 ngày cùng kế hoạch can thiệp cấp điều hành cho các tài khoản có nguy cơ rời bỏ nhằm bảo vệ tỷ lệ giữ chân doanh thu GRR và NRR.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **90-Day Proactive Renewal Management and At-Risk Account Save Plans** (**Quy trình gia hạn hợp đồng 90 ngày và kế hoạch cứu tài khoản rủi ro**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Managing upcoming B2B contract renewals starting at T-120 to T-90 days before expiration.
- Intervening on accounts showing Red/Yellow health, budget freeze threats, or competitor evaluations.
- Standardizing renewal forecasting and auto-renewal notice workflows across CS and Account Management.

**Sample Prompts (EN / VI):**
- *"Use `sal-renewal-90day-save-playbook` to execute 90-Day Proactive Renewal Management and At-Risk Account Save Plans for my current project."*
- *"Áp dụng skill `sal-renewal-90day-save-playbook` (Quy trình gia hạn hợp đồng 90 ngày và kế hoạch cứu tài khoản rủi ro) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for 90-Day Proactive Renewal Management and At-Risk Account Save Plans."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Renewals are won or lost 90-180 days before the signature date; starting at T-30 is already too late.
- Separate technical/adoption remediation from commercial negotiation so save concessions are earned.
- Forecast renewal risk honestly; never hide an at-risk logo in 'Commit' hoping for a last-minute miracle.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Contract & Notice Metadata** | Renewal date, current ARR, uplift/price-cap clauses, and opt-out notice deadline. |
| **Health & Usage Snapshot** | Current health score, adoption trend, open escalations, and Champion status. |
| **Value Realization Evidence** | Quantified outcomes achieved since last renewal or onboarding. |
| **Commercial Save Levers** | Approved retention options (phased seats, temporary bridge, executive sponsorship). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Contract & Notice Metadata": "<Renewal date, current ARR, uplift/price-cap clau>",
  "Health & Usage Snapshot": "<Current health score, adoption trend, open escal>",
  "Value Realization Evidence": "<Quantified outcomes achieved since last renewal >",
  "Commercial Save Levers": "<Approved retention options (phased seats, tempor>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Run T-90 Renewal Audit and Risk Classification
  - Inspect every account at T-90 (T-120 for enterprise) for health score, sponsor stability, and contract notice terms.
  - Classify each renewal into Secure (Auto/Low Risk), Growth Opportunity, or At-Risk (Save Plan Required).

### Step 2: Deliver Value Recap and Confirm Renewal Process (T-75)
  - Present realized ROI and verify whether any procurement, legal, or budget changes affect this year's renewal.
  - Confirm the exact approver and PO timeline required ahead of the notice deadline.

### Step 3: Execute Structured Save Plan for At-Risk Accounts
  - Diagnose the root cause of churn risk (Unmet Value, Budget Cut, Sponsor Loss, Product Gap, Competitor).
  - Assign an Executive Sponsor, launch a 30-day targeted remediation sprint with weekly check-ins, and document progress.

### Step 4: Negotiate Commercial Save Options Only After Value Plan
  - If budget contraction is real, offer right-sized seat tiers or a 6-month bridge with clear expansion triggers.
  - Require multi-year commitment or case-study/reference participation in exchange for any price protection.

### Step 5: Close Renewal On Time and Conduct Post-Mortem on Losses
  - Secure signed renewal paperwork or confirmed auto-renewal before expiration to avoid month-to-month leakage.
  - Run an objective churn post-mortem on every lost logo to feed Product, Sales, and CS improvements.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- T-90 Gate: 100% of upcoming renewals must have verified risk status and procurement owner logged by T-90 days.
- Gross Revenue Retention (GRR) = (Starting ARR - Contraction - Churn) / Starting ARR (capped at 100%).
- At-Risk Save Escalation: Any Red account > $25k ARR within 120 days of renewal triggers mandatory VP/Exec Sponsor pairing.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Assuming an auto-renewal clause guarantees retention without checking customer satisfaction or usage.
- [!] Offering panic 30% discounts on T-5 days without fixing the underlying adoption failure.
- [!] Allowing contracts to lapse into grace periods without invoicing or formal extension.

### Verification Checklist
- [ ] 90-day rolling renewal forecast classified by Secure, Expand, and At-Risk.
- [ ] Value realization summary and confirmed procurement timeline per account.
- [ ] Written 30-day Save Plan with Executive Sponsor and remediation milestones for Red accounts.
- [ ] Structured churn post-mortem log for any non-renewed contracts.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-renewal-90day-save-playbook.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-renewal-90day-save-playbook` (Windows) or `~/.gemini/config/plugins/sal-renewal-90day-save-playbook` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-renewal-90day-save-playbook/` into `.agents/skills/sal-renewal-90day-save-playbook` or `.claude/skills/sal-renewal-90day-save-playbook`.

### Repository Layout / Cấu trúc tệp
```text
sal-renewal-90day-save-playbook/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-renewal-90day-save-playbook/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
