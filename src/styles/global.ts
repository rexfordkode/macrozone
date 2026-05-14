import { StyleSheet } from "react-native";

export const colors = {
  background: "#1a1a2e",
  primary: "#4fc3f7",
  secondary: "#0f3460",
  textPrimary: "#ffffff",
  textSecondary: "#a0a0b0",
  alert: "#ff6f61",
  header: "#242444",
  surface: "#2a2a4a",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: "bold",
    marginBottom: 16,
    marginTop: 30,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
