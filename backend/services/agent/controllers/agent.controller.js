import { Graph } from "@langchain/core/runnables/graph";
import axios from "axios";

export const agent = async (req, res) => {
    try {
        const { prompt, conversationId} = req.body;
        await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`, {
            conversationId, role: "user", content: prompt
        });
        const result = await Graph.invoke({
            prompt, conversationId
        })
        const res = result.aiResponse;
        return res.status(200).jsno(res)
    } catch (error) {
        console.error("Error in agent controller:", error);
        return res.status(500).json({ error: "Failed to process agent request" });
    }
}