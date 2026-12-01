import api from "../../utils/axios"

export const createConversation = async () => {
    try {
        const {date} = await api.get("/api/chat/create-conversation");
        console.log("conversation created", date);
    } catch(e) {
        console.error("Error creating conversation:", e);
    }
}