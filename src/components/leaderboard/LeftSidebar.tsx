"use client";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SportsEsportsRoundedIcon from "@mui/icons-material/SportsEsportsRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import { Box, Stack, Typography } from "@mui/material";

type NavItem = {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
};

const navItems: NavItem[] = [
  { label: "LEARN", icon: <HomeRoundedIcon fontSize="small" /> },
  { label: "PRACTICE", icon: <SportsEsportsRoundedIcon fontSize="small" /> },
  { label: "LEADERBOARDS", icon: <EmojiEventsRoundedIcon fontSize="small" />, active: true },
  { label: "QUESTS", icon: <TaskAltRoundedIcon fontSize="small" /> },
  { label: "SHOP", icon: <StorefrontRoundedIcon fontSize="small" /> },
  { label: "PROFILE", icon: <AccountCircleRoundedIcon fontSize="small" /> },
  { label: "MORE", icon: <MoreHorizRoundedIcon fontSize="small" /> },
];

export function LeftSidebar() {
  return (
    <Box
      sx={{
        width: 236,
        minHeight: "100vh",
        px: 2.2,
        pt: 2.1,
        pb: 2,
        borderRight: "2px solid #203347",
        bgcolor: "#0a1a2b",
      }}
    >
      <Typography
        sx={{
          color: "#73d216",
          fontSize: 50,
          fontFamily: "var(--font-baloo), cursive",
          lineHeight: 1,
          letterSpacing: 0.2,
          mb: 3.1,
        }}
      >
        duolingo
      </Typography>

      <Stack spacing={1.05}>
        {navItems.map((item) => (
          <Stack
            key={item.label}
            direction="row"
            alignItems="center"
            spacing={1.2}
            sx={{
              height: 50,
              px: 1.5,
              borderRadius: 2.4,
              color: item.active ? "#7fc8ff" : "#d0dceb",
              border: item.active ? "2px solid #3a6f9f" : "1px solid transparent",
              background: item.active ? "#13293d" : "transparent",
              fontWeight: 900,
              letterSpacing: 0.35,
              fontSize: 13,
            }}
          >
            <Box
              sx={{
                width: 25,
                height: 25,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                color: item.active ? "#f8c542" : "#95a9be",
              }}
            >
              {item.icon}
            </Box>
            <Typography sx={{ fontSize: 13, fontWeight: 900 }}>{item.label}</Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
