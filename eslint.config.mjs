import nextVitals from "eslint-config-next/core-web-vitals";

export default [
  ...nextVitals,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      // The existing client-only views initialize state after hydration.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];
