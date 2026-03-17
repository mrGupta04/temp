"use client";

import { Box, ButtonBase, Paper, Stack, Typography } from "@mui/material";

const emojiOptions = ["😎", "🎉", "💪", "👀", "🍿", "🇫🇷", "🦉", "💯", "💩", "🏆", "🧁", "🤓"];

type EmojiStatusPanelProps = {
  selectedEmoji: string;
  onSelectEmoji: (emoji: string) => void;
};

export function EmojiStatusPanel({ selectedEmoji, onSelectEmoji }: EmojiStatusPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.7, sm: 1.9 },
        borderRadius: 1.2,
        border: "1px solid #35536a",
        background: "#0d2234",
      }}
    >
      <Stack spacing={1.25}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography sx={{ fontWeight: 800, fontSize: 17 }}>
            Set your status
          </Typography>
          <Typography color="#4ea7ff" sx={{ fontWeight: 800, fontSize: 14, cursor: "pointer" }} onClick={() => onSelectEmoji("🔥")}>
            CLEAR
          </Typography>
        </Stack>

        <Stack alignItems="center" sx={{ pt: 0.05, pb: 0.25 }}>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                width: 102,
                height: 102,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                bgcolor: "#b38cff",
                fontSize: 36,
              }}
            >
              {selectedEmoji}
            </Box>
            <Box sx={{ position: "absolute", top: -2, right: -10, fontSize: 30 }}>{"🦉"}</Box>
            <Box
              sx={{
                position: "absolute",
                right: 5,
                bottom: 3,
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: "#8cd329",
                border: "2px solid #102233",
              }}
            />
          </Box>
        </Stack>

        <Typography color="text.secondary" fontSize={14}>
          Status Emoji
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
            gap: 0.68,
          }}
        >
          {emojiOptions.map((emoji) => {
            const active = emoji === selectedEmoji;
            return (
              <ButtonBase
                key={emoji}
                onClick={() => onSelectEmoji(emoji)}
                sx={{
                  py: 0.55,
                  minHeight: 45,
                  borderRadius: 1.6,
                  border: active ? "2px solid #58cc02" : "1px solid #2f4558",
                  backgroundColor: active ? "#1d3f17" : "#13283b",
                  fontSize: 22,
                  transition: "all 140ms ease",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    backgroundColor: "#1a3248",
                  },
                }}
              >
                {emoji}
              </ButtonBase>
            );
          })}
        </Box>
      </Stack>
    </Paper>
  );
}
