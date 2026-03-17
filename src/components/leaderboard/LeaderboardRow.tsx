"use client";

import { Avatar, Box, Stack, Typography } from "@mui/material";
import type { LeaderboardUser } from "./types";

type LeaderboardRowProps = {
  user: LeaderboardUser;
  rank: number;
};

function rankColor(rank: number): string {
  if (rank <= 10) return "#8dd82d";
  return "#dbe6f3";
}

export function LeaderboardRow({ user, rank }: LeaderboardRowProps) {
  const initials = user.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        py: user.isCurrentUser ? 1.05 : 0.9,
        px: { xs: 0.95, sm: 1.2 },
        borderRadius: user.isCurrentUser ? 2.8 : 2.2,
        backgroundColor: user.isCurrentUser ? "#41505f" : "transparent",
        border: user.isCurrentUser ? "1px solid #4a5d70" : "1px solid transparent",
      }}
    >
      <Stack direction="row" spacing={1.25} alignItems="center">
        <Box
          sx={{
            width: 24,
            display: "grid",
            placeItems: "center",
            fontWeight: 900,
            fontSize: 16,
            lineHeight: 1,
            color: rankColor(rank),
          }}
        >
          <Typography fontWeight={900} sx={{ fontSize: 24, lineHeight: 1 }}>
            {rank}
          </Typography>
        </Box>

        <Box sx={{ position: "relative" }}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: user.avatarColor, fontWeight: 800, fontSize: 14 }}>{initials}</Avatar>
          <Box
            sx={{
              position: "absolute",
              right: -2,
              top: -4,
              minWidth: 15,
              height: 15,
              px: 0.25,
              borderRadius: 999,
              display: "grid",
              placeItems: "center",
              bgcolor: "#f2f7fc",
              color: "#1f3142",
              border: "1px solid #9fb1c3",
              fontSize: 10,
              lineHeight: 1,
            }}
          >
            {user.statusEmoji}
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "#8bd629",
              border: "2px solid #162a3d",
            }}
          />
        </Box>

        <Stack spacing={0.1}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Typography fontWeight={800} color="text.primary" sx={{ letterSpacing: 0.1, fontSize: 15.5 }}>
              {user.name}
            </Typography>
          </Stack>
          {user.subtitle ? (
            <Typography fontSize={12} color="#ffbd45" fontWeight={700}>
              {user.subtitle}
            </Typography>
          ) : null}
        </Stack>
      </Stack>

      <Stack direction="row" spacing={0.5} alignItems="center">
        <Typography fontWeight={800} color="#dce7f3" sx={{ fontSize: 14 }}>
          {user.xp.toLocaleString()}
        </Typography>
        <Typography color="#91a6bc" fontWeight={800} fontSize={12}>
          XP
        </Typography>
      </Stack>
    </Stack>
  );
}
