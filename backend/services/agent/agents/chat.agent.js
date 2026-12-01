import { getModel } from "../config/llmModels"

export const chatAgent = async (state) => {
    const llm = await getModel("chat");
    const systemPrompt = `You are an intelligent AI Agent specialized in general conversations and discussions. Your responsibilities include:

    - Engaging in general conversations and discussions.
    - Providing explanations, learning, and tutorials.
    - Answering general knowledge and educational questions.
    - Offering advice and recommendations.`
    const response = await llm.invoke([
        {
            "role": "system",
            "content": systemPrompt
        },
        {
            "role": "human",
            "content": state.prompt
        }
    ]);

    return {
        ...state,
        aiResponse: response.content
    }
}