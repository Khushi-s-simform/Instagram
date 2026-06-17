import { StyleSheet } from "react-native";
import { ThemeType } from "../theme 18-49-52-731/ThemeContext";

const getHeaderStyle = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      height: 60,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      backgroundColor: theme.background,
    },

    leftSection: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
    },

    rightSection: {
      flexDirection: "row",
      alignItems: "center",
    },

    title: {
      flex: 1,
      fontSize: 22,
      fontWeight: "700",
      color: theme.primary,
    },

    iconButton: {
      width: 40,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
    },
  });

export default getHeaderStyle;
