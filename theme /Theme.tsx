export type Theme = {
  background: string;
  text: string;
  primary: string;
  secondary: string;
  border: string;
  card: string;
};

// ================= LIGHT THEME =================

export const lightTheme: Theme = {
  background: "#FBF8FF",
  text: "#111827",
  primary: "#4352A5",
  secondary: "#5856D6",
  border: "#E5E7EB",
  card: "#FFFFFF",
};

// ================= DARK THEME =================

export const darkTheme: Theme = {
  background: "#0F1115",
  text: "#FFFFFF",
  primary: "#5B6BFF",
  secondary: "#7C7CFF",
  border: "#23262F",
  card: "#1A1D24",
};
