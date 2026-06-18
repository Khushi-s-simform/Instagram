import { ExpoConfig } from "expo/config";
import "tsx/cjs";

const config: ExpoConfig = {
  name: "Instagram",
  slug: "Instagram",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "instagram",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,

  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.khushi-shah.Instagram",
  },

  android: {
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
    package: "com.khushishah.Instagram",
  },

  web: {
    output: "static",
    favicon: "./assets/images/favicon.png",
  },

  plugins: [
    "expo-router",

    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash-icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff",
        dark: {
          backgroundColor: "#000000",
        },
      },
    ],

    [
      "expo-dev-client",
      {
        launchMode: "most-recent",
        defaultLaunchURL: "http://localhost:8081",

        android: {
          defaultLaunchURL: "http://10.0.0.2:8081",
        },

        toolsButton: true,
        skipOnboarding: false,
        showMenuAtLaunch: true,
      },
    ],

    ["./plugins/withPlugin.ts", { API_KEY: process.env.API_KEY }],
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },

  extra: {
    router: {},
    eas: {
      projectId: "ffc7a9e7-6224-4ed2-a5fa-fd3ec3304095",
    },
  },
};

export default config;
