export type LeaderboardUser = {
  id: string;
  name: string;
  xp: number;
  avatarColor: string;
  statusEmoji: string;
  subtitle?: string;
  isCurrentUser?: boolean;
};
