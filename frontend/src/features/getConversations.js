import api from "../../utils/axios"

export const getConversation = async () => {
    try {
        const {date} = await api.get("/api/chat/get-conversations");
        console.log("conversation retrieved", date);
    } catch(e) {
        console.error("Error retrieving conversation:", e);
    }
}