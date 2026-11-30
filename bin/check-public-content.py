#!/usr/bin/env python3
"""Block accidental publication of local review material and draft downloads."""
import re
import json
import hashlib
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
files = subprocess.check_output(
    ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
).decode().split("\0")
issues = []
approval_path = root / "docs/APPROVED_DOWNLOADS.json"
approved_downloads = {}
if approval_path.is_file():
    approval = json.loads(approval_path.read_text())
    if not approval.get("approved_by") or not approval.get("approved_on") or not approval.get("basis"):
        issues.append(("docs/APPROVED_DOWNLOADS.json", "missing approval record"))
    else:
        approved_downloads = {item["path"]: item["sha256"] for item in approval["files"]}
    for name, expected in approved_downloads.items():
        path = root / name
        if not name.startswith("assets/") or ".." in Path(name).parts or not path.is_file() or path.is_symlink():
            issues.append((name, "approved download missing or invalid"))
        elif hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            issues.append((name, "approved download changed since release"))
patterns = {
    "private discussion reference": re.compile(r"\b\d{4}-\d{2}-\d{2}-(?:meeting-with|master-thesis-defense|[^\s`\"']*pre-phd-agreement)[^\s`\"']*\.md"),
    "private key": re.compile(r"-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----"),
    "credential": re.compile(r"\b(?:ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{35,})\b"),
}
for name in sorted(set(files)):
    if not name:
        continue
    path = root / name
    if name.startswith(".private-audit/"):
        issues.append((name, "private review material tracked"))
        continue
    if not path.is_file() or path.is_symlink():
        continue
    if name.startswith("assets/") and path.suffix.lower() == ".pdf" and re.search(r"interim|draft", path.name, re.I) and name not in approved_downloads:
        issues.append((name, "unreleased interim/draft download"))
    if name.startswith(("_data/", "_pages/", "_posts/", "_news/", "_bibliography/", "_includes/", "_layouts/", "docs/")) and path.suffix in {".yml", ".yaml", ".md", ".json", ".txt", ".bib", ".liquid"}:
        text = path.read_text(errors="replace")
        for label, pattern in patterns.items():
            if pattern.search(text):
                issues.append((name, label))
if subprocess.run(["git", "check-ignore", "-q", ".private-audit/review.json"], cwd=root).returncode:
    issues.append((".gitignore", "private review directory is not ignored"))
if issues:
    for name, label in issues:
        print(f"FAIL: {name}: {label}")
    raise SystemExit(1)
print("Public-content checks passed: no tracked private review files, unapproved draft downloads, private discussion references, or detected credentials.")
