import { useEffect, useRef, useState } from "react";
import { Box, IconButton, Paper, Avatar, Typography } from "@mui/material";
import ChatInput from "../chatInput/ChatInput.component";
import {
  styleImage,
  styleSpanTyping,
  sxAvatar,
  sxBox,
  sxBoxContainer,
  sxHeaderBox,
  sxIconButton,
  sxMessagePaper,
  sxPaper,
  sxTypingBox,
} from "./Chatbot.styles";
import { SendMessage } from "../../service/chatbot.service";
import { v4 as uuidv4 } from "uuid";

import UserIcon from "@mui/icons-material/Person";
import BotIcon from "@mui/icons-material/SmartToy";

interface Message {
  id?: string;
  message: string;
  sender: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "0", message: "Hello! How can I assist you today?", sender: "bot" },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const messageEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const simulateTyping = (
    message: string,
    messageId: string,
    callback: () => void
  ) => {
    let index = 0;
    const interval = setInterval(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, message: message.slice(0, index + 1) }
            : msg
        )
      );
      index++;

      if (index >= message.length) {
        clearInterval(interval);
        callback();
      }
    }, 50);
  };

  const handleSend = async (message: string) => {
    setMessages((prevMessages) => [
      ...prevMessages,
      { message: message, sender: "user" },
    ]);

    try {
      setIsTyping(true);

      // Send the user's message to the backend API
      const data = await SendMessage(message);

      // Simulate bot typing delay
      // setTimeout(() => {
      //   const botResponse = `Bot: Here's a mock response to: ${message}`;
      const id = uuidv4();
      setMessages((prevMessages) => [
        ...prevMessages,
        { message: data.response, sender: "bot", id: id },
      ]);

      simulateTyping(data.response, id, () => setIsTyping(false));
      // }, 1500);
    } catch (error) {
      console.error("Error with JSON Server API:", error);
      setIsTyping(false);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          message: "Sorry, Something went wrong. Please try again later.",
          sender: "bot",
        },
      ]);
    }
  };

  return (
    <Box sx={sxBoxContainer}>
      <IconButton sx={sxIconButton} color="primary" onClick={toggleChat}>
        {!isOpen ? (
          <img src="/chatbot.png" alt="Chatbot Icon" style={styleImage} />
        ) : (
          <img
            src="/chatbot_close.png"
            alt="Chatbot Close Icon"
            style={styleImage}
          />
        )}
      </IconButton>

      {isOpen && (
        <Paper sx={sxPaper}>
          <Box sx={sxHeaderBox}>
            <Avatar sx={sxAvatar}>
              <BotIcon color="primary" />
            </Avatar>
            <Typography color="secondary" ml={2}>
              ChatBot
            </Typography>
          </Box>
          <Box sx={sxBox}>
            {messages.map((msg, index) => (
              <Box
                key={index}
                display="flex"
                mb={1}
                gap="8px"
                alignItems="flex-start"
                sx={{
                  flexDirection: msg.sender === "user" ? "row-reverse" : "row",
                }}
              >
                <Avatar sx={sxAvatar}>
                  {msg.sender === "user" ? (
                    <UserIcon />
                  ) : (
                    <BotIcon color="primary" />
                  )}
                </Avatar>
                <Paper
                  sx={{
                    ...sxMessagePaper,
                    backgroundColor:
                      msg.sender === "user" ? "#f3f3f5" : "primary.main",
                    color: msg.sender === "user" ? "#000" : "common.white",
                  }}
                >
                  {msg.message}
                </Paper>
              </Box>
            ))}
            <div ref={messageEndRef} />
          </Box>

          <Box p={2}>
            {isTyping && (
              <Box sx={sxTypingBox}>
                <span style={styleSpanTyping}>typing...</span>
              </Box>
            )}
            <ChatInput
              isDisabled={isTyping}
              onSend={handleSend}
              onAttach={() => {}}
            />
          </Box>
        </Paper>
      )}
    </Box>
  );
};

export default Chatbot;
