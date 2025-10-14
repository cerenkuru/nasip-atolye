import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#f97316" }, // orange-500
    secondary: { main: "#fb923c" }, // orange-400
    background: { default: "#f8fafc", paper: "#ffffff" }, // off-white/snow
    text: { primary: "#0f172a", secondary: "#334155" },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: [
      "Inter var, Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  // components: {
  //   MuiButton: {
  //     defaultProps: { disableElevation: true },
  //     styleOverrides: {
  //       root: { borderRadius: 9999 },
  //     },
  //   },
  //   MuiPaper: {
  //     styleOverrides: {
  //       rounded: { borderRadius: 16 },
  //     },
  //   },
  //   MuiCssBaseline: {
  //     styleOverrides: {
  //       body: {
  //         backgroundImage: "none",
  //       },
  //     },
  //   },
  // },
});

export default theme;
