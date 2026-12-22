import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  slug: "what-ai-can-and-cannot-do",
  pathSlug: "ai-foundations-and-applications",
  title: "Introduction to AI",
  duration: "16 min",
  summary: "Understand what AI applications do, where they can help, and why their outputs need review.",
  objectives: ["Describe an AI model as part of a larger application", "Identify a useful task and a reason to check its output"],
  prerequisite: "None. No previous AI or programming experience is required.",
  sections: [
    {
      heading: "AI is a broad field",
      body: ["Artificial intelligence covers a range of methods used to perform tasks that people associate with intelligence, such as recognizing patterns, making predictions, or generating language. Machine learning is one approach that learns patterns from data; not every AI system works in the same way.", "A recommendation, a predicted category, and a generated explanation are different kinds of output. Whether any of them is useful depends on the task, the people affected, and how the application is designed."],
    },
    {
      heading: "A model is part of a system",
      body: ["A model processes inputs to produce outputs. A product around it also needs a clear purpose, an interface, appropriate data handling, checks, and people responsible for decisions.", "A study assistant might take a learner’s question and a course note, suggest an answer, and show the supporting passage. If the note does not contain the answer, the application should be able to say so."],
    },
    {
      heading: "Useful output still needs evidence",
      body: ["An AI response can sound confident while being inaccurate, incomplete, or inappropriate. A link or citation should be checked against the actual claim; a model’s explanation is not proof that its answer is correct.", "Match the level of review to the risk. For consequential decisions, use reliable evidence, qualified human judgment, and an established process rather than accepting a generated answer as the final authority."],
      notes: [{ type: "mistake", title: "Common mistake", text: "A fluent answer is not automatically a verified fact. Check important claims against appropriate sources." }],
    },
    {
      heading: "What you will build",
      body: ["In this course you will explore data, machine learning, language models, prompting, evaluation, and responsible use. You will also run a small model locally. Each lesson includes a check and a short practice task.", "The final project evaluates a small set of human-reviewed study-assistant outcomes using an offline Python program. It does not require an AI account or paid API, and its tiny example is not proof of real-world accuracy."],
    },
  ],
  recap: ["An AI model is one part of a larger system.", "Check important outputs against evidence and keep a person responsible for consequential decisions."],
  check: { question: "Why should you check an AI-generated answer?", options: ["AI always refuses to answer", "Fluent language can still be inaccurate", "A model only works with images"], answer: 1, feedback: "AI systems can produce plausible but inaccurate answers. Verification is part of responsible use." },
  exercise: { prompt: "An assistant summarizes a long article. What should a learner check before sharing its summary?", hints: ["Compare the claims with the original source.", "Look for missing context or invented details."], solution: "Compare the key claims with the article, check that important context is preserved, remove unsupported details, and link to the original source." },
  sources: [{ label: "NIST: AI risk management framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }],
};

export default lesson;
