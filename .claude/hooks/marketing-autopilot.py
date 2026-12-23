#!/usr/bin/env python3
"""Hooks that keep RYX marketing work on the owner's rules (in-session, no agents since 21 Dec 2026).

session (SessionStart): print today's brief from marketing/status/status.json
        (overdue, due today, waiting on the owner, next days) so every session
        starts from the same task list.
prompt  (UserPromptSubmit): if the owner's message is about marketing or sales
        work, remind Claude of the workflow, priorities and today's task counts.
publish (PreToolUse on Chrome tools): before Claude opens Meta Business Suite,
        Instagram, Facebook or LinkedIn, remind it of the pre-publish gate.
        Once per session, so it does not repeat on every click.
Never blocks anything; on any error it prints nothing and exits 0.
"""
import json, os, re, sys, tempfile

KEYWORDS = r"post|posts|posting|reel|reels|carousel|poster|caption|captions|schedul\w*|linkedin|instagram|insta|facebook|fb|hashtag\w*|trial reel|marketing|campaign|insights?|competitor\w*|thumbnail|story|stories|listing|google business|gbp|justdial|indiamart|acadrix|valoryx|school\\w*|demo\\w*|leads?|outreach|brochure|call script|calls?|emails?|sales|investors?|pending|status|board|today"
MARKETING = re.compile(rf"\b({KEYWORDS})\b", re.I)
PUBLISH_HOSTS = re.compile(r"business\.facebook\.com|facebook\.com|instagram\.com|linkedin\.com|business\.google\.com", re.I)

PROMPT_CONTEXT = """[marketing-autopilot] RYX marketing work. Owner rule (21 Dec 2026): do it ALL in this session, no background agents.
1. Load marketing-rnd (BRAND-BRIEF, ORGANIC-STRATEGY, GROWTH-PLAYBOOK, week-NN/PLAN.md). Priority order: overdue/today tasks in marketing/status/status.json > Acadrix school sales (demos) > the 2 weekly posts (1 Meta reel, 1 LinkedIn) > anything else. Update the task file (tools/status/status.py set) whenever a task changes. Google Business Profile is PARKED (owner 21 Dec: freelancing, not a registered company yet, cannot verify).
2. Research yourself (WebSearch / curl official sources). Draft yourself. Craft skills are optional helpers run inline via the Skill tool (ig-reel, ig-caption, ig-carousel, copywriting) - never the Agent tool.
3. Before showing the owner, and again on the exact final file + text before any schedule/publish: run the 10-point best-post check (marketing-rnd section 4) yourself and show the score.
4. Results = messages, DEMO comments, calls, GBP actions. Not views.
5. Owner approves exact content first. Organic only, never paid. No AI label. Acadrix is out of beta (owner 22 Dec): sell it to schools and investors, but no invented proof."""

PUBLISH_CONTEXT = """[marketing-autopilot] Publishing site. Gate before any schedule/publish click: you ran the 10-point check yourself on the exact final caption + file (9/10+), the owner said yes to this exact content, no Boost/paid option, no automated likes/follows/comments/DMs, LinkedIn is posted by the owner by hand, Google Business Profile: never type the owner's phone/address/passwords or verification codes."""


STATUS_SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "marketing", "tools", "status", "status.py")


def status_brief():
    import subprocess
    r = subprocess.run([sys.executable, STATUS_SCRIPT, "brief"], capture_output=True, text=True, timeout=8)
    return r.stdout.strip()


def status_counts():
    lines = status_brief().splitlines()
    heads = [l for l in lines if l.endswith(":") and not l.startswith("-")]
    counts = []
    for h in heads:
        i = lines.index(h)
        n = 0
        for l in lines[i + 1:]:
            if l.startswith("- "):
                n += 1
            elif l.strip().startswith("...and"):
                n += int(l.split()[1])
            else:
                break
        counts.append(f"{h[:-1].lower()} {n}")
    return "Today's tasks: " + (", ".join(counts) or "none open") + " (run marketing/tools/status/status.py brief for the list)."


def emit(event, text):
    print(json.dumps({"hookSpecificOutput": {"hookEventName": event, "additionalContext": text}}))


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "prompt"
    data = json.load(sys.stdin)
    if mode == "session":
        brief = status_brief()
        if brief:
            emit("SessionStart", brief)
    elif mode == "prompt":
        if MARKETING.search(data.get("prompt", "")):
            emit("UserPromptSubmit", PROMPT_CONTEXT + "\n" + status_counts())
    elif mode == "publish":
        url = json.dumps(data.get("tool_input", {}))
        if not PUBLISH_HOSTS.search(url):
            return
        session = re.sub(r"[^\w-]", "", data.get("session_id", "nosession"))
        flag = os.path.join(tempfile.gettempdir(), f"ryx-publish-gate-{session}")
        if os.path.exists(flag):
            return
        open(flag, "w").close()
        emit("PreToolUse", PUBLISH_CONTEXT)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass
    sys.exit(0)
