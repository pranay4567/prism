from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd

# --- App Setup ---
app = Flask(__name__)
# Allow requests from your React frontend (update port if yours is different)


# ============================================================================
# ASSESSMENT DATA
# ============================================================================

SKILLS_LIST = [
    "Strategic Thinking", "Analytical Thinking", "Decision-Making", "Problem-Solving",
    "Emotional Intelligence", "Collaboration", "Cultural Intelligence",
    "Leadership", "Communication", "Ethical Integrity",
    "Adaptability", "Learning Agility"
]

DOMAIN_MAP = {
    "Cognitive & Strategic": ["Strategic Thinking", "Analytical Thinking", "Decision-Making", "Problem-Solving"],
    "Interpersonal & Relational": ["Emotional Intelligence", "Collaboration", "Cultural Intelligence"],
    "Influence & Communication": ["Leadership", "Communication", "Ethical Integrity"],
    "Foundational & Adaptive": ["Adaptability", "Learning Agility"]
}

QUESTIONS = [
    {"skill": "Strategic Thinking", "text": "I regularly think about how today’s decisions can affect my long-term goals."},
    {"skill": "Strategic Thinking", "text": "I can anticipate future challenges or trends in situations I’m involved in."},
    {"skill": "Strategic Thinking", "text": "I enjoy connecting different ideas or events to see the bigger strategic picture."},
    {"skill": "Analytical Thinking", "text": "I like breaking down complex problems into smaller, manageable parts."},
    {"skill": "Analytical Thinking", "text": "I base my decisions on evidence and logical analysis rather than just intuition."},
    {"skill": "Analytical Thinking", "text": "I question assumptions—even commonly accepted ones—before reaching conclusions."},
    {"skill": "Decision-Making", "text": "I can make choices confidently even when the outcome is uncertain."},
    {"skill": "Decision-Making", "text": "I weigh both short-term and long-term effects before deciding on something important."},
    {"skill": "Decision-Making", "text": "I take responsibility for my decisions and reflect on them to improve future choices."},
    {"skill": "Problem-Solving", "text": "I stay calm and focused when faced with an unexpected challenge."},
    {"skill": "Problem-Solving", "text": "I can generate multiple possible solutions before choosing the best one."},
    {"skill": "Problem-Solving", "text": "I analyze the root cause of a problem instead of just treating its symptoms."},
    {"skill": "Emotional Intelligence", "text": "I can usually sense when someone around me feels uncomfortable or stressed."},
    {"skill": "Emotional Intelligence", "text": "I manage my emotions well, even during pressure or conflict."},
    {"skill": "Emotional Intelligence", "text": "I adjust my communication based on the emotional state of the person I’m interacting with."},
    {"skill": "Collaboration", "text": "I enjoy working with others to achieve shared goals."},
    {"skill": "Collaboration", "text": "I make an effort to ensure everyone’s ideas are heard in a team."},
    {"skill": "Collaboration", "text": "I help resolve disagreements in a group in a fair and constructive manner."},
    {"skill": "Cultural Intelligence", "text": "I enjoy interacting with people from different cultural or social backgrounds."},
    {"skill": "Cultural Intelligence", "text": "I adapt my behavior and communication style when working with people who think differently from me."},
    {"skill": "Cultural Intelligence", "text": "I actively try to learn from diverse perspectives to improve my worldview."},
    {"skill": "Leadership", "text": "I often step up to take responsibility when a group needs direction."},
    {"skill": "Leadership", "text": "I try to motivate others by aligning team goals with their personal interests."},
    {"skill": "Leadership", "text": "I reflect on how my actions and words influence the growth of people around me."},
    {"skill": "Communication", "text": "I express my ideas clearly in conversations or discussions."},
    {"skill": "Communication", "text": "I adapt my way of speaking or writing depending on the audience."},
    {"skill": "Communication", "text": "I use communication as a tool to persuade, inspire, or create alignment."},
    {"skill": "Ethical Integrity", "text": "I choose to do the right thing even when it’s not the easiest option."},
    {"skill": "Ethical Integrity", "text": "I consider fairness and honesty as key factors when making decisions."},
    {"skill": "Ethical Integrity", "text": "I am comfortable standing by ethical choices even if they go against group pressure."},
    {"skill": "Adaptability", "text": "I stay composed when plans suddenly change or things don’t go as expected."},
    {"skill": "Adaptability", "text": "I can easily adjust my approach when new information appears."},
    {"skill": "Adaptability", "text": "I view change as an opportunity to grow rather than something to resist."},
    {"skill": "Learning Agility", "text": "I enjoy learning new things, even if they are outside my comfort zone."},
    {"skill": "Learning Agility", "text": "I actively seek feedback and use it to improve myself."},
    {"skill": "Learning Agility", "text": "I reflect on past experiences to identify lessons I can apply to new situations."}
]

ARCHETYPES = {
    0: {"name": "Strategic Analyst", "emoji": "🧠", "badge": "🧠 Strategist",
        "desc": "You are driven by logic, data, and a long-term vision. You excel at deconstructing complex problems and foreseeing future trends."},
    1: {"name": "Empathetic Collaborator", "emoji": "❤️", "badge": "❤️ Empath",
        "desc": "You are the team's heart. Your strength lies in understanding people, fostering psychological safety, and building bridges."},
    2: {"name": "Purposeful Communicator", "emoji": "🔥", "badge": "🔥 Communicator",
        "desc": "You are a natural motivator and guide, leading with strong ethical principles and an ability to inspire action."},
    3: {"name": "Adaptive Visionary", "emoji": "🌱", "badge": "🌍 Visionary",
        "desc": "You are a growth-oriented and resilient individual. You thrive in change, learn from every experience, and see new challenges as opportunities."}
}

# ============================================================================
# --- COMPLETE ADVICE DICTIONARIES (THE FIX) ---
# ============================================================================

STRENGTH_FEEDBACK = {
    "Strategic Thinking": "To complement this, practice **Scenario Planning**. Use your foresight to map out 3 potential 'what-if' futures for a project, not just one.",
    "Analytical Thinking": "To enhance this, focus on **Data Visualization**. Use your analytical mind to build a simple chart (e.g., in Excel or Google Sheets) that *tells a story* with your data.",
    "Decision-Making": "To sharpen this, develop your **Risk Assessment** skills. For your next big decision, write down the potential *upside*, *downside*, and a *mitigation plan* for the downside.",
    "Problem-Solving": "To master this, practice **First Principles Thinking**. Break a complex problem down to its most fundamental, unarguable truths, then build your solution up from there.",
    "Emotional Intelligence": "To amplify this, focus on **Empathic Leadership**. Use your ability to sense emotions to *proactively* ask a teammate 'How are you *really* doing with this project?'",
    "Collaboration": "To level-up this skill, learn **Constructive Conflict Resolution**. When a disagreement arises, volunteer to mediate and find the 'win-win' solution for the group.",
    "Cultural Intelligence": "To deepen this, practice **Active Perspective-Taking**. In your next cross-cultural interaction, pause and try to articulate the *other person's* point of view in your own head.",
    "Leadership": "To expand this, focus on **Delegation & Empowerment**. Your next step is to grow *other* leaders. Find a task you normally do and fully entrust it to a team member.",
    "Communication": "To make this a true power, master **Persuasive Storytelling**. Next time you present, don't just share data; wrap it in a compelling narrative (Problem, Action, Result).",
    "Ethical Integrity": "To make this actionable, practice **Voicing Values**. Find a safe, low-stakes environment to practice *how* you would constructively voice an ethical concern.",
    "Adaptability": "To harness this, build **Proactive Change Management**. Instead of just reacting well to change, be the one who *initiates* a small, smart change to improve a process.",
    "Learning Agility": "To operationalize this, build a **Personal Knowledge Management (PKM)** system. Use a simple tool (like Notion, Obsidian, or even just a doc) to actively connect what you learn.",
}

WEAKNESS_FEEDBACK = {
    "Strategic Thinking": "Start small by connecting your *daily tasks* to your *weekly goals*. Before starting a task, ask: 'How does this help my main goal for the week?'",
    "Analytical Thinking": "Practice the **'5 Whys'** technique. When a problem occurs, ask 'Why?' five times to drill down past the surface-level symptom to the root cause.",
    "Decision-Making": "Build confidence by making **small, low-risk decisions daily**. Track the outcomes and reflect for 5 minutes at the end of the day. This builds judgment.",
    "Problem-Solving": "Use a **structured framework**. Next time you face a challenge, write down: 1. Define the Problem, 2. List 3 Options, 3. Pick One, 4. List Next Step.",
    "Emotional Intelligence": "Start by **naming your own emotions**. Set a reminder 3x a day to pause and ask, 'What am I feeling right now?' This builds the foundation of self-awareness.",
    "Collaboration": "In your next team meeting, take on the role of **facilitator**. Your only goal: ensure you hear at least one idea from *every single person* in the group.",
    "Cultural Intelligence": "Actively seek out one article, movie, or song from a **culture completely different** from your own this week. Discuss what you learned with a friend.",
    "Leadership": "You don't have to be 'in charge' to lead. Practice **'leading from any seat'** by being the person who clarifies goals, summarizes discussions, or motivates a teammate.",
    "Communication": "Practice the **'PREP' framework** for clearer speaking: **P**oint (your main idea), **R**eason (why it's important), **E**xample (a specific case), **P**oint (reiterate).",
    "Ethical Integrity": "Find a **personal 'code'** or set of values that matter to you. Write them down (e.g., 'Honesty, Fairness, Courage'). This gives you a 'North Star' *before* a tough situation arises.",
    "Adaptability": "Intentionally **'break your routine'** in a small, safe way this week (e.g., take a new route to work, use a different software tool). This builds your 'flexibility' muscle.",
    "Learning Agility": "At the end of each week, write down **one thing you learned** and **one thing you'd do differently**. This formalizes reflection into a simple, powerful habit.",
}

GAME_PLAN_ACTIONS = {
    "Strategic Thinking": {"goal": "Connect daily actions to long-term vision", "action": "Read one industry trend report monthly and write 3 'what if' scenarios."},
    "Analytical Thinking": {"goal": "Sharpen analytical reasoning", "action": "Practice one 'logic puzzle' or 'brain teaser' (e.g., on an app) 3 times a week."},
    "Decision-Making": {"goal": "Build decision-making confidence", "action": "For one week, give yourself a 1-minute timer for all *small* decisions (e.g., what to eat, which email to answer first)."},
    "Problem-Solving": {"goal": "Develop structured problem-solving", "action": "Take one 'mini-case study' (from a business news article) and write out a 1-page solution framework."},
    "Emotional Intelligence": {"goal": "Increase self and social awareness", "action": "Practice 'active listening' in one conversation per day. Your goal is to make the other person feel heard."},
    "Collaboration": {"goal": "Become a more effective teammate", "action": "In your next group project, volunteer for the 'un-glamorous' task (e.g., taking notes, organizing files)."},
    "Cultural Intelligence": {"goal": "Broaden cultural understanding", "action": "Follow 5 creators/thinkers on social media from different countries or backgrounds than your own."},
    "Leadership": {"goal": "Practice informal leadership", "action": "Organize one small group activity (e.g., a study group, a weekend hike, a virtual game night)."},
    "Communication": {"goal": "Improve communication clarity", "action": "Record a 1-minute voice memo explaining a complex idea. Listen back and re-record it until it's simple."},
    "Ethical Integrity": {"goal": "Strengthen ethical frameworks", "action": "Read about one real-world ethical dilemma in business (e.g., an HBR case) and decide what you would have done."},
    "Adaptability": {"goal": "Increase comfort with change", "action": "This week, say 'yes' to a (safe) new experience or task you would normally avoid."},
    "Learning Agility": {"goal": "Build a consistent reflection habit", "action": "Start a '5-Minute Journal' prompt: 'What's one thing I was wrong about today?'"}
}

# ============================================================================
# ANALYSIS FUNCTIONS
# ============================================================================

def calculate_scores(responses_dict):
    # responses_dict is {"Q1": 5, "Q2": 3, ...}
    # Map 1-5 scale to 0-1 scale
    responses_scaled = {q: (val - 1) / 4 for q, val in responses_dict.items()}
    
    skill_scores = {}
    for skill in SKILLS_LIST:
        skill_qs = [f"Q{i+1}" for i, q in enumerate(QUESTIONS) if q["skill"] == skill]
        skill_scores[skill] = np.mean([responses_scaled[q] for q in skill_qs])
        
    skill_scores_series = pd.Series(skill_scores).sort_values(ascending=False)
    
    domain_scores = {}
    for domain, skills in DOMAIN_MAP.items():
        domain_scores[domain] = np.mean([skill_scores[s] for s in skills])
        
    domain_scores_series = pd.Series(domain_scores)
    
    return skill_scores_series, domain_scores_series

def get_archetype(domain_scores):
    top_domain = domain_scores.idxmax()
    if top_domain == "Cognitive & Strategic": return ARCHETYPES[0]
    elif top_domain == "Interpersonal & Relational": return ARCHETYPES[1]
    elif top_domain == "Influence & Communication": return ARCHETYPES[2]
    else: return ARCHETYPES[3]

# ============================================================================
# API ENDPOINT
# ============================================================================

@app.route("/analyze", methods=["POST"])
def analyze_responses():
    try:
        # 1. Get responses from React frontend
        responses_dict = request.json.get("responses")
        if not responses_dict or len(responses_dict) != 36:
            return jsonify({"error": "Incomplete assessment"}), 400
            
        # 2. Run analysis
        skill_scores, domain_scores = calculate_scores(responses_dict)
        archetype = get_archetype(domain_scores)
        
        top_5_skills = skill_scores.head(5)
        bottom_5_skills = skill_scores.tail(5)
        
        # 3. Format feedback (Now using the correct, complete dictionaries)
        strength_feedback = [
            {"skill": skill, "score": score, "feedback": STRENGTH_FEEDBACK.get(skill, "No specific advice available.")}
            for skill, score in top_5_skills.items()
        ]
        
        weakness_feedback = [
            {"skill": skill, "score": score, "feedback": WEAKNESS_FEEDBACK.get(skill, "No specific advice available.")}
            for skill, score in bottom_5_skills.iloc[::-1].items()
        ]
        
        game_plan = [
            {"skill": skill, "details": GAME_PLAN_ACTIONS.get(skill, {})}
            for skill in bottom_5_skills.index.tolist()
        ]

        # 4. Bundle everything into a JSON response
        results = {
            "archetype": archetype,
            "domain_scores": domain_scores.to_dict(),
            "skill_scores": skill_scores.to_dict(),
            "feedback": {
                "strengths": strength_feedback,
                "weaknesses": weakness_feedback,
            },
            "game_plan": game_plan
        }
        
        return jsonify(results)

    except Exception as e:
        print(f"Error during analysis: {e}") # Added print for debugging
        return jsonify({"error": str(e)}), 500

# This is for running with `python app.py`
if __name__ == '__main__':
    app.run(debug=True)