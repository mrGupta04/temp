"use client";

import SportsScoreRoundedIcon from "@mui/icons-material/SportsScoreRounded";
import { Box, Button, Stack, Typography } from "@mui/material";

type EmptyLeaderboardStateProps = {
  onStartLesson: () => void;
};

const previewRows = [
  { rank: 8, name: "LE TRUONG GIANG", xp: 12, avatar: "🤓" },
  { rank: 9, name: "Haki", xp: 12, avatar: "💬" },
  { rank: 10, name: "PRANAV KOSHA", xp: 10, avatar: "🔥" },
  { rank: 11, name: "Kobalt", xp: 9, avatar: "🕶️" },
  { rank: 12, name: "ngocmai", xp: 7, avatar: "🍿" },
];

export function EmptyLeaderboardState({ onStartLesson }: EmptyLeaderboardStateProps) {
  return (
    <Stack spacing={2.5} sx={{ mt: 0.5 }}>
      <Stack spacing={1.1} alignItems="center" sx={{ textAlign: "center", mb: 0.6 }}>
        <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
          Complete a lesson to join this week&apos;s leaderboard
        </Typography>
        <Button
          variant="outlined"
          onClick={onStartLesson}
          sx={{
            borderColor: "#33485b",
            color: "#8dc4ff",
            fontWeight: 800,
            px: 4,
            borderRadius: 2.5,
          }}
        >
          Start a lesson
        </Button>
      </Stack>

      <Stack spacing={0.7}>
        {previewRows.map((row, index) => (
          <Box
            key={row.rank}
            sx={{
              display: "grid",
              gridTemplateColumns: "34px 40px minmax(140px, 1fr) 70px",
              alignItems: "center",
              gap: 1,
              height: 50,
              px: 0.8,
              borderRadius: 2,
              opacity: 0.42 + index * 0.1,
            }}
          >
            <Typography sx={{ color: "#9cb1c5", fontWeight: 900, fontSize: 17 }}>{row.rank}</Typography>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                bgcolor: "#667d93",
                display: "grid",
                placeItems: "center",
                fontSize: 16,
              }}
            >
              {row.avatar}
            </Box>
            <Typography sx={{ color: "#adc0d2", fontWeight: 800, fontSize: 14.5 }}>{row.name}</Typography>
            <Typography sx={{ ml: "auto", color: "#94aabd", fontWeight: 800, fontSize: 14 }}>{row.xp} XP</Typography>
          </Box>
        ))}
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          mt: 0.5,
          p: 1.35,
          borderRadius: 2.5,
          bgcolor: "#2f4052",
          border: "1px solid #3f5468",
        }}
      >
        <Stack direction="row" spacing={1.1} alignItems="center">
          <Box sx={{ width: 34, display: "grid", placeItems: "center", color: "#8ba2b8", fontWeight: 900 }}>-</Box>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                bgcolor: "#b38cff",
                display: "grid",
                placeItems: "center",
                fontSize: 22,
              }}
            >
              {"🕶️"}
            </Box>
            <Box sx={{ position: "absolute", right: -1, top: -2, fontSize: 17 }}>{"🦉"}</Box>
          </Box>
          <Typography fontWeight={800} color="#ccd9e8">
            You
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.5} alignItems="center" color="#8ea3b7">
          <SportsScoreRoundedIcon sx={{ fontSize: 16 }} />
          <Typography fontWeight={800}>0 XP</Typography>
        </Stack>
      </Stack>
    </Stack>
  );
}
