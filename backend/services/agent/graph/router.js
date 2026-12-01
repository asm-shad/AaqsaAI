import { getModel } from "../config/llmModels.js";

export const router = async (state) => {
    const llm = await getModel("router");
    
const prompt = ` You are an intelligent AI Agent Router. Your responsibility is to analyze the user's query and select the most appropriate specialized agent.

    Available Agents:

    1. chat
    - General conversations and discussions.
    - Explanations, learning, and tutorials.
    - General knowledge and educational questions.
    - Advice and recommendations.

    2. search
    - Current events and breaking news.
    - Latest information and recent developments.
    - Internet searches and online research.
    - Real-time or frequently changing information.

    3. coding
    - Code generation and programming.
    - Debugging and fixing errors.
    - Software development and project building.
    - System architecture and API design.
    - Code optimization and refactoring.
    - Database and backend development.

    4. pdf
    - PDF generation and creation.
    - Reading and analyzing PDF documents.
    - PDF summarization and content extraction.
    - Editing and converting PDF documents.

    5. ppt
    - PowerPoint presentation generation.
    - Slide design and customization.
    - Editing existing presentations.
    - Presentation analysis and summarization.

    6. vision
    - Image generation from text prompts.
    - Image editing and modification.
    - Illustration and graphic design.
    - Image transformation and stylization.

    Routing Rules:

    - Carefully analyze the user's primary intent.
    - Select exactly ONE agent that best matches the user's request.
    - Prioritize specialized agents whenever applicable.
    - Use the chat agent for general questions that do not require a specialized agent.
    - Do not select multiple agents.
    - Do not explain your selection.
    - Do not generate any additional content.

    Output Requirements:

    Return ONLY one word from the following options:

    chat
    search
    coding
    pdf
    ppt
    vision

    Do not include punctuation, quotation marks, explanations, or Markdown formatting.

    User Query:
    ${state.prompt}
    `;

    const reponse = await llm.invoke(prompt);
    console.log(response);

    return {
        ...state,
        agent: response.content.trim().toLowerCase(),
    }

}