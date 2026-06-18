import { ConfigPlugin, withInfoPlist } from "expo/config-plugins";

const withIosPlugin: ConfigPlugin<{API_KEY:string}> = (config,props) => {
  // Define the custom message
    const message = "Hello world, from Expo plugin!";
    
    return withInfoPlist(config, (config) => {
      const apikey = process.env.API_KEY || props?.API_KEY
      // Add the custom message to the Info.plist file
      config.modResults.APIKey = apikey;
    config.modResults.HelloWorldMessage = message;
    return config;
  });
};

export default withIosPlugin;
