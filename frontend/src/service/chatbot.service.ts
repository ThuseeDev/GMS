import axiosChatbotInstance from "./axiosChatbotInstance";

export const SendMessage = async (message: string) => {
    try {
        const response = await axiosChatbotInstance.post(
            "/api/chatbotfunction_v1",
            {
                userMessage: message,
            }
        );
        return response.data;
    } catch (error: unknown) {
        if (error instanceof Error) {
            throw new Error(error.message || "Error in chatbot response");
        }
    }
};