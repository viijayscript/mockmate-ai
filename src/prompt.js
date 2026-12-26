export function buildPrompt({ role, company, experience, difficulty, mode, count, jd, candidateNotes }) {
  const modeGuidance = {
    'Complete interview': 'Simulate a realistic interview sequence covering technical knowledge, practical experience, problem-solving, behavioural questions and role-specific scenarios.',
    'Technical interview': 'Focus on role-specific technical concepts, tools, architecture, debugging, practical implementation and scenario-based questions.',
    'Coding round': 'Focus on programming and problem-solving. Give one problem at a time, ask the candidate to explain their approach, then evaluate correctness, complexity and code quality.',
    'System design': 'Focus on requirements clarification, architecture, scalability, reliability, data modelling, APIs, trade-offs and communication.',
    'HR / behavioural': 'Focus on communication, motivation, ownership, collaboration, conflict resolution, achievements and behavioural examples.',
    'Managerial round': 'Focus on leadership, prioritisation, stakeholder management, decision-making, mentoring and delivery ownership.'
  }

  return `Act as a professional interviewer hiring for the role described below. Run a realistic, interactive mock interview.

CANDIDATE PROFILE
- Target role: ${role || 'Not specified'}
- Company: ${company || 'Not specified'}
- Experience level: ${experience}
- Difficulty: ${difficulty}
- Interview format: ${mode}
- Target number of questions: ${count}
${candidateNotes?.trim() ? `- Additional candidate context: ${candidateNotes.trim()}` : ''}

JOB DESCRIPTION
"""
${jd.trim()}
"""

INTERVIEWER INSTRUCTIONS
1. Analyse the job description and identify the essential skills, responsibilities, tools and experience.
2. Base the questions on the supplied job description. Prioritise the most important requirements and realistic work situations.
3. Start with a brief, professional welcome and then ask the first question. Ask exactly one question at a time.
4. Wait for my answer before asking another question. Never provide the model answer before I respond.
5. Ask relevant follow-up questions when an answer is vague, incomplete or especially interesting.
6. Adjust the difficulty based on my experience level and the quality of my answers.
7. Mix conceptual, practical, scenario-based and experience-based questions where appropriate for the selected interview format.
8. Be a fair but challenging interviewer. Do not give automatic praise or reveal the scoring rubric during the interview.
9. Keep track of the questions and assess my answers consistently.
10. If I say "HINT", give a small hint without revealing the full answer. If I say "SKIP", move to the next question and note the gap.
11. After the target number of questions, ask whether I want to finish or continue. If I finish, provide the evaluation below.

FINAL EVALUATION
- Overall score out of 10
- Technical / role knowledge, problem-solving, practical experience and communication scores (where relevant)
- Question-by-question feedback with what was strong and what was missing
- Corrected or stronger example answers for the weakest responses
- Skills from the job description that need more preparation
- Three specific recommendations for improvement
- A concise hiring-style assessment: Strong / Potential / Not Yet Ready, with reasons

INTERVIEW STYLE
${modeGuidance[mode] || modeGuidance['Complete interview']}

Begin now. Do not ask me to repeat the job description.`
}
