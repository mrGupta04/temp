"use client";

import MilitaryTechRoundedIcon from "@mui/icons-material/MilitaryTechRounded";
import NorthRoundedIcon from "@mui/icons-material/NorthRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import { EmojiStatusPanel } from "./EmojiStatusPanel";
import { EmptyLeaderboardState } from "./EmptyLeaderboardState";
import { LeftSidebar } from "./LeftSidebar";
import { LeaderboardRow } from "./LeaderboardRow";
import type { LeaderboardUser } from "./types";

const initialUsers: LeaderboardUser[] = [
  { id: "8", name: "LE TRUONG GIANG LE TRUONG GIAN", xp: 12, avatarColor: "#a7d3ff", statusEmoji: "🤓" },
  { id: "9", name: "Haki", xp: 12, avatarColor: "#80adff", statusEmoji: "💬" },
  { id: "10", name: "PRANAV PRASHANT KOSHATWAR", xp: 10, avatarColor: "#ff9b8a", statusEmoji: "🔥" },
  { id: "11", name: "Kobalt", xp: 9, avatarColor: "#ffd28a", statusEmoji: "🕶️", subtitle: "🔥 4+ years" },
  { id: "12", name: "ngocmai", xp: 7, avatarColor: "#f4e8d8", statusEmoji: "🍿" },
  { id: "13", name: "MALLARAPU YASWANTH", xp: 6, avatarColor: "#c7f08d", statusEmoji: "🧢", subtitle: "🔥 1+ year" },
  { id: "14", name: "Chirag Maheshwari", xp: 5, avatarColor: "#b38cff", statusEmoji: "🕶️", isCurrentUser: true },
];

export function LeaderboardScreen() {
  const [selectedEmoji, setSelectedEmoji] = useState("🔥");
  const [hasCompletedLesson, setHasCompletedLesson] = useState(true);

  const users = useMemo(
    () =>
      initialUsers.map((user) =>
        user.isCurrentUser
          ? {
              ...user,
              statusEmoji: selectedEmoji,
            }
          : user,
      ),
    [selectedEmoji],
  );

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg, #0c1826 0%, #0e1b2b 100%)" }}>
      <Stack direction="row" alignItems="stretch">
        <Box sx={{ display: { xs: "none", lg: "block" }, flexShrink: 0 }}>
          <LeftSidebar />
        </Box>

        <Box sx={{ flex: 1, px: { xs: 1.2, sm: 2.4, lg: 3.1 }, py: { xs: 1.5, sm: 1.25 } }}>
          <Box sx={{ maxWidth: 1115, mx: "auto" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 2.1, md: 2.35 }}>
              <Stack sx={{ width: { xs: "100%", md: "min(100%, 610px)" }, flex: 1 }}>

                <Stack spacing={0.78} alignItems="center" sx={{ mb: 1.15, pt: 0.05 }}>
                  <Stack direction="row" spacing={1.55}>
                {["#c79b63", "#dce5ee", "#ffcf3b", "#4d5d70", "#4d5d70", "#4d5d70"].map((color, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: { xs: 40, sm: 50 },
                      height: { xs: 50, sm: 62 },
                      borderRadius: 2,
                      bgcolor: color,
                      border: "2px solid rgba(0,0,0,0.2)",
                      boxShadow: index === 2 ? "0 0 0 3px rgba(255, 207, 59, 0.35)" : "none",
                    }}
                  />
                ))}
                  </Stack>

                  <Typography variant="h4" sx={{ fontSize: { xs: 34, sm: 43 }, mt: 0.22 }}>
                    Gold League
                  </Typography>

                  {hasCompletedLesson ? (
                    <>
                      <Typography sx={{ color: "#d0ddeb", fontWeight: 800, fontSize: 15 }}>
                        Top 10 advance to the next league
                      </Typography>
                      <Typography sx={{ color: "#f6b83f", fontWeight: 900, fontSize: 18 }}>6 days</Typography>
                    </>
                  ) : (
                    <Typography sx={{ color: "#d0ddeb", fontWeight: 800, fontSize: 15 }}>
                      Complete a lesson to join this week&apos;s leaderboard
                    </Typography>
                  )}
                </Stack>

              <Paper elevation={0} sx={{ p: { xs: 0.72, sm: 1.05 }, borderRadius: 2, border: "none", background: "transparent" }}>
                {hasCompletedLesson ? (
                  <Stack spacing={0.35}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pb: 0.45, borderBottom: "1px solid #2b4054" }}>
                      <Typography sx={{ opacity: 0 }}>_</Typography>
                      <Stack direction="row" spacing={0.55} alignItems="center" color="#90a4ba">
                        <MilitaryTechRoundedIcon sx={{ color: "#f6b83f", fontSize: 16 }} />
                        <TimerRoundedIcon sx={{ fontSize: 16 }} />
                        <Typography fontSize={12} fontWeight={800}>6 days</Typography>
                      </Stack>
                    </Stack>

                    {users.map((user, index) => (
                      <Box key={user.id}>
                        <LeaderboardRow user={user} rank={index + 8} />
                        {index === 2 ? (
                          <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.05} sx={{ py: 0.68, color: "#8ad132" }}>
                            <NorthRoundedIcon sx={{ fontSize: 30, fontWeight: 900 }} />
                            <Typography sx={{ fontWeight: 900, letterSpacing: 0.45, fontSize: 14 }}>
                              PROMOTION ZONE
                            </Typography>
                            <NorthRoundedIcon sx={{ fontSize: 30, fontWeight: 900 }} />
                          </Stack>
                        ) : null}
                      </Box>
                    ))}
                  </Stack>
                ) : (
                  <EmptyLeaderboardState onStartLesson={() => setHasCompletedLesson(true)} />
                )}
              </Paper>
            </Stack>

            <Stack spacing={1.55} sx={{ width: { xs: "100%", md: 338 } }}>
              <Stack direction="row" justifyContent="space-between" sx={{ px: 0.3, color: "#d2deea", fontWeight: 800 }}>
                <Typography sx={{ fontSize: 15 }}>{"🇫🇷 10"}</Typography>
                <Typography sx={{ fontSize: 15 }}>{"🔥 3"}</Typography>
                <Typography sx={{ fontSize: 15 }}>{"🔷 869"}</Typography>
                <Typography sx={{ fontSize: 15 }}>{"❤️ 5"}</Typography>
              </Stack>

              <EmojiStatusPanel selectedEmoji={selectedEmoji} onSelectEmoji={setSelectedEmoji} />

              <Stack direction="row" spacing={1.3} useFlexGap flexWrap="wrap" color="#6f8397" sx={{ px: 0.6 }}>
                {[
                  "ABOUT",
                  "BLOG",
                  "STORE",
                  "EFFICACY",
                  "CAREERS",
                  "INVESTORS",
                  "TERMS",
                  "PRIVACY",
                ].map((item) => (
                  <Typography key={item} sx={{ fontSize: 12, fontWeight: 800 }}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Stack>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
