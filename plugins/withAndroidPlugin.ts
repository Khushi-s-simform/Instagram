import { ConfigPlugin, withAndroidManifest } from "expo/config-plugins";

const withAndroidPlugin: ConfigPlugin<{ API_KEY: string }> = (
  config,
  props
) => {
  // Define a custom message
  const message = "Hello world, from Expo plugin!";

  return withAndroidManifest(config, (config) => {
    const apikey = process.env.API_KEY || props?.API_KEY;
    const mainApplication = config?.modResults?.manifest?.application?.[0];

    if (mainApplication) {
      // Ensure meta-data array exists
      if (!mainApplication["meta-data"]) {
        mainApplication["meta-data"] = [];
      }

      // Add the custom message as a meta-data entry
      mainApplication["meta-data"].push({
        $: {
          "android:name": "HelloWorldMessage",
          "android:value": message,
        },
      });
      mainApplication["meta-data"].push({
        $: {
          "android:name": "API_KEY",
          "android:value": apikey,
        },
      });
    }
    return config;
  });
};

export default withAndroidPlugin;
