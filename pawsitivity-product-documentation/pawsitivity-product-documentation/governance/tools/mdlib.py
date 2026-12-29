"""Shared helpers for the validator and the export builder."""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
ORDER = ['README.md','FINAL-HANDOVER.md','00-source-audit.md','01-product-discovery-and-market-research.md','02-product-requirements-document.md','03-system-software-requirements.md','04-ux-design-and-user-flows.md','05-system-architecture-and-data-design.md','06-business-and-monetization-strategy.md','07-security-privacy-and-trust.md','08-delivery-and-validation-plan.md','governance/open-questions.md','governance/decision-register.md','governance/assumption-register.md','governance/risk-register.md','governance/requirements-traceability-matrix.md','governance/quality-assurance-report.md','governance/execution-status.md','research/evidence-register.md']
def slug(t):  # GitHub heading rule
    t = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', t); t = re.sub(r'[`*]', '', t).strip().lower()
    return re.sub(r'[^\w\- ]', '', t).replace(' ', '-')
def body(p): return re.sub(r'```.*?```', '', p.read_text(), flags=re.S)
def headings(p):
    seen, out = {}, []
    for m in re.finditer(r'^(#{1,6}) (.+?)\s*$', body(p), re.M):
        s = slug(m[2]); n = seen.get(s, 0); seen[s] = n+1; out.append((len(m[1]), m[2], s if not n else f'{s}-{n}'))
    return out
