import React, { useState } from "react";
import { Box, TextField, IconButton, Paper } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";

import {
  sxBoxWrapper,
  sxEmojiBoxWrapper,
  sxIconButton,
  sxInput,
  sxPaper,
  sxTextField,
} from "./ChatInput.styles";

interface Props {
  isDisabled: boolean;
  onSend: (message: string) => void;
  onAttach: (file: File) => void;
}

const ChatInput = (props: Props) => {
  const { isDisabled, onSend, onAttach } = props;
  const [input, setInput] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleSend = () => {
    if (input.trim()) {
      onSend(input);
      setInput("");
    }
  };

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    setInput((prevInput) => prevInput + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onAttach(event.target.files[0]);
    }
  };

  return (
    <Paper sx={sxPaper}>
      <TextField
        variant="outlined"
        size="small"
        placeholder="Add a comment..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !isDisabled) {
            e.preventDefault();
            handleSend();
          }
        }}
        multiline
        minRows={1}
        maxRows={3}
        sx={sxTextField}
      />
      <Box sx={sxBoxWrapper}>
        <Box>
          <IconButton onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
            <EmojiEmotionsIcon />
          </IconButton>
          <input
            accept="image/*"
            style={sxInput}
            id="icon-button-file"
            type="file"
            onChange={handleFileChange}
          />
          <label htmlFor="icon-button-file">
            <IconButton component="span">
              <AttachFileIcon />
            </IconButton>
          </label>
          {/* <IconButton>
            <FormatBoldIcon />
          </IconButton> */}
        </Box>
        <IconButton
          disabled={isDisabled}
          sx={sxIconButton}
          color="primary"
          onClick={handleSend}
        >
          <img src="/send_icon.png" alt="send_icon" />
        </IconButton>
      </Box>
      {showEmojiPicker && (
        <Box sx={sxEmojiBoxWrapper}>
          <EmojiPicker
            height={340}
            reactionsDefaultOpen={true}
            onEmojiClick={handleEmojiClick}
          />
        </Box>
      )}
    </Paper>
  );
};

export default ChatInput;
