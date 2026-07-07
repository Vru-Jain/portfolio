// eslint-config-next@16 ships a pure flat-config array (embedded plugin
// objects). Routing it through FlatCompat.extends() — built for legacy
// eslintrc-shaped shareable configs — crashes with "Converting circular
// structure to JSON" when eslint's legacy schema validator rejects the
// flat-shaped input and then fails to format its own error. Import the
// flat config directly instead.
import nextConfig from "eslint-config-next";

const config = [
  ...nextConfig,
  { ignores: [".next/**", "node_modules/**", "public/**"] },
];
export default config;
