<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-renewal-90day-save-playbook.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-renewal-90day-save-playbook'
)

$ErrorActionPreference = 'Stop'
$SkillId = '367'
$SkillSlug = 'sal-renewal-90day-save-playbook'
$RepoUrl = 'https://github.com/vbc-official/sal-renewal-90day-save-playbook.git'

$RequiredInputs = @(
    @{ Field = 'Contract & Notice Metadata'; Detail = 'Renewal date, current ARR, uplift/price-cap clauses, and opt-out notice deadline.' },
    @{ Field = 'Health & Usage Snapshot'; Detail = 'Current health score, adoption trend, open escalations, and Champion status.' },
    @{ Field = 'Value Realization Evidence'; Detail = 'Quantified outcomes achieved since last renewal or onboarding.' },
    @{ Field = 'Commercial Save Levers'; Detail = 'Approved retention options (phased seats, temporary bridge, executive sponsorship).' }
)
$Checklist = @(
    '90-day rolling renewal forecast classified by Secure, Expand, and At-Risk.',
    'Value realization summary and confirmed procurement timeline per account.',
    'Written 30-day Save Plan with Executive Sponsor and remediation milestones for Red accounts.',
    'Structured churn post-mortem log for any non-renewed contracts.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = '90-Day Proactive Renewal Management and At-Risk Account Save Plans'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
