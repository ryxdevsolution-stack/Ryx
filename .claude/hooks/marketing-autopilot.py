#!/usr/bin/env python3
"""Hooks that make the RYX marketing agents run on their own.

prompt  (UserPromptSubmit): if the owner's message is about marketing work,
        tell Claude to run the marketing-rnd skill and its agent stages.
publish (PreToolUse on Chrome tools): before Claude opens Meta Business Suite,
        Instagram, Facebook or LinkedIn, remind it of the pre-publish gate.
        Once per session, so it does not repeat on every click.
Never blocks anything; on any error it prints nothing and exits 0.
"""
import json, os, re, sys, tempfile

KEYWORDS = r"post|posts|posting|reel|reels|carousel|poster|caption|captions|schedul\w*|linkedin|instagram|insta|facebook|fb|hashtag\w*|trial reel|marketing|campaign|insights?|competitor\w*|thumbnail|story|stories|listing|google business|gbp|justdial|indiamart"
MARKETING = re.compile(rf"\b({KEYWORDS})\b", re.I)
PUBLISH_HOSTS = re.compile(r"business\.facebook\.com|facebook\.com|instagram\.com|linkedin\.com|business\.google\.com", re.I)

PROMPT_CONTEXT = """[marketing-autopilot] This message is RYX marketing work. Without being asked:
1. Run the marketing-rnd skill (load BRAND-BRIEF, ORGANIC-STRATEGY, GROWTH-PLAYBOOK, week PLAN, status handoff first).
2. Run the agent stage that fits, in the background, using the project agents in .claude/agents/:
   - new reel/carousel/poster/caption/LinkedIn post -> ryx-trend-scout (+ ryx-local-search if it is about listings/website)
   - finished draft, before showing the owner -> ryx-post-auditor (score must be 9/10+)
   - before scheduling/publishing anything -> ryx-post-auditor on the exact final text and file
   - weekly review / insights / 'is it working' -> ryx-growth-reviewer
   Skip a stage only if it already ran for this same piece in this session; say which agents ran.
3. Also use the craft skills/agents for the stage (see 'Skills and agents map' in marketing-rnd SKILL.md):
   reel -> instagram-agent:ig-reel + master-skills:virality (+ Short-Video Editing Coach agent for the cut);
   caption -> instagram-agent:ig-caption; carousel -> instagram-agent:ig-carousel; YouTube -> youtube-agent:yt-shorts / yt-script / yt-seo;
   LinkedIn -> LinkedIn Content Creator agent; weekly plan -> instagram-agent:ig-plan; profile -> instagram-agent:ig-profile;
   website/landing copy -> copywriting + ryx-local-search; brand check -> marketing:brand-review. Say which ran.
4. Agents and skills only research, draft and review. The owner still approves exact content before anything is scheduled or published. Organic only, never paid. Acadrix stays low-key and never says "beta" publicly."""

PUBLISH_CONTEXT = """[marketing-autopilot] You are about to work on a publishing site. Gate before any schedule/publish click:
the exact caption + file passed ryx-post-auditor (9/10+), the owner said yes to this exact content, no Boost/paid option, no automated likes/follows/comments/DMs, LinkedIn is posted by the owner by hand."""


def emit(event, text):
    print(json.dumps({"hookSpecificOutput": {"hookEventName": event, "additionalContext": text}}))


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "prompt"
    data = json.load(sys.stdin)
    if mode == "prompt":
        if MARKETING.search(data.get("prompt", "")):
            emit("UserPromptSubmit", PROMPT_CONTEXT)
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
