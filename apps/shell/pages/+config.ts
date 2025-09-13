import type { Config } from "vike/types";
import vikeReact from "vike-react/config";

import Layout from "../layouts/LayoutDefault.js";

// Default config (can be overridden by pages)
// https://vike.dev/config

const config: Config = {
  // https://vike.dev/Layout
  Layout,

  // https://vike.dev/head-tags
  title: "Matt's Portfolio",
  description: "Website and projects of Matt (matt@goodsmith.dev)",

  extends: vikeReact,
};

export default config;
