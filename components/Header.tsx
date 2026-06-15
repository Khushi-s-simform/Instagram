import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useThemeContext } from "../theme /ThemeContext";
import getHeaderStyle from "./HeaderStyle";

type IconName = React.ComponentProps<typeof MaterialIcons>["name"];

type Props = {
  title: string;
  showBack?: boolean;
  rightIcon?: IconName;
  anotherIcon?: IconName;
  onPressRight?: () => void;
  onPressAnother?: () => void;
};

export default function Header({
  title,
  showBack = false,
  rightIcon,
  anotherIcon,
  onPressRight,
  onPressAnother,
}: Props) {
  const { theme } = useThemeContext();
  const styles = getHeaderStyle(theme);

  return (
    <SafeAreaView edges={["top"]}>
      <View style={styles.container}>
        {/* Left Section */}
        <View style={styles.leftSection}>
          {showBack && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.back()}
              style={styles.iconButton}
            >
              <MaterialIcons
                name="arrow-back"
                size={24}
                color={theme.text}
              />
            </TouchableOpacity>
          )}

          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
        </View>

        {/* Right Section */}
        <View style={styles.rightSection}>
          {anotherIcon && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onPressAnother}
              style={styles.iconButton}
            >
              <MaterialIcons
                name={anotherIcon}
                size={24}
                color={theme.primary}
              />
            </TouchableOpacity>
          )}

          {rightIcon && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onPressRight}
              style={styles.iconButton}
            >
              <MaterialIcons
                name={rightIcon}
                size={24}
                color={theme.primary}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}