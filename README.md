# ExamDuo Frontend Internship Task

Duolingo-inspired Leaderboard screen built with Next.js and Material UI.

The implementation focuses on the middle leaderboard section, right-side status panel interaction, and required UI states from the assignment.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Material UI (MUI)

## Features Implemented

### 1. Leaderboard UI

- User rank positions
- User avatars with status indicators
- XP values on the right side of each row
- Promotion zone separator
- Current user row highlight

### 2. Yet to Do a Lesson State

- Placeholder leaderboard rows
- Prompt text for lesson completion
- Start lesson call-to-action

### 3. Emoji Status Update

- Emoji selector panel on the right
- Click-to-update status emoji
- Selected emoji reflected in the profile status indicator and current user row

### 4. Responsive Layout (Brownie Points)

- Desktop: full composition with sidebar + leaderboard + status panel
- Tablet and mobile: stacked layout with adaptive spacing and sizing

## Project Structure

src
- app
	- layout.tsx
	- page.tsx
	- globals.css
- components
	- leaderboard
		- LeaderboardScreen.tsx
		- LeaderboardRow.tsx
		- EmptyLeaderboardState.tsx
		- EmojiStatusPanel.tsx
		- LeftSidebar.tsx
		- types.ts
- theme
	- theme.ts

## Run Locally

1. Install dependencies

	 npm install

2. Start development server

	 npm run dev

3. Open

	 http://localhost:3000

## Quality Checks

- Lint

	npm run lint

- Production build

	npm run build

## Evaluation Mapping

- UI accuracy: implemented with screenshot-driven spacing, colors, and component composition
- Component modularity: split into reusable leaderboard-specific components
- Code quality and structure: typed models, clean separation of UI sections
- Handling of UI states: active leaderboard, yet-to-do state, emoji updates

## Notes

- Left sidebar is implemented, though optional per task statement.
- The UI is optimized for close visual similarity to the provided references.
