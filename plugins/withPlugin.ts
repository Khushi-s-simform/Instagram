import { ConfigPlugin } from "expo/config-plugins";
import withAndroidPlugin from "./withAndroidPlugin";
import withIosPlugin from "./withIosPlugin";

const withPlugin: ConfigPlugin<{ API_KEY: string }> = (config, props) => {
  // Apply Android modifications first
  config = withAndroidPlugin(config,props);
  // Then apply iOS modifications and return
  return withIosPlugin(config, props);
};

export default withPlugin;
