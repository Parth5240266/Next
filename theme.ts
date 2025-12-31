import { createTheme, alpha } from "@mui/material/styles";

const primaryMain = "#2B3674";
const accentMain = "#4B3CFA";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: primaryMain },
    secondary: { main: accentMain },
    background: {
      default: "#F6F7FB",
      paper: "#FFFFFF",
    },
    success: { main: "#22C55E" },
    warning: { main: "#F59E0B" },
    error: { main: "#EF4444" },
    info: { main: "#38BDF8" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.015em" },
    h3: { fontWeight: 700, letterSpacing: "-0.01em" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "none",
        },
        contained: {
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: `linear-gradient(120deg, ${alpha(primaryMain, 0.92)}, ${alpha(
            accentMain,
            0.9
          )})`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        },
      },
    },
  },
});

