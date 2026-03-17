"use client";

import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#58cc02",
      light: "#86e13f",
      dark: "#3f9801",
    },
    secondary: {
      main: "#4aa5ff",
    },
    background: {
      default: "#0d1b2a",
      paper: "#11263a",
    },
    text: {
      primary: "#e8f0f7",
      secondary: "#90a4ba",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: "var(--font-nunito), sans-serif",
    h4: {
      fontFamily: "var(--font-baloo), cursive",
      fontWeight: 700,
      letterSpacing: 0.4,
    },
    h5: {
      fontFamily: "var(--font-baloo), cursive",
      fontWeight: 700,
      letterSpacing: 0.3,
    },
    button: {
      fontWeight: 800,
      textTransform: "none",
    },
  },
});
