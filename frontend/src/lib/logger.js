/**
 * =====================================================
 * Logger Utility
 * =====================================================
 *
 * Centralized application logger.
 *
 * Development:
 *   Logs to browser console.
 *
 * Production:
 *   Replace with Sentry, Firebase Crashlytics,
 *   LogRocket, etc.
 */

const isDevelopment = import.meta.env.DEV;

const format = (level, scope, ...messages) => [
  `[${level}]`,
  scope ? `[${scope}]` : "",
  ...messages,
];

export const logger = {
  info(scope, ...messages) {
    if (!isDevelopment) return;

    console.info(...format("INFO", scope, ...messages));
  },

  warn(scope, ...messages) {
    if (!isDevelopment) return;

    console.warn(...format("WARN", scope, ...messages));
  },

 error(scope, error, ...messages) {
  console.error(
    ...format(
      "ERROR",
      scope,
      ...messages,
    ),
  );

  console.error(error);
},
  debug(scope, ...messages) {
    if (!isDevelopment) return;

    console.debug(...format("DEBUG", scope, ...messages));
  },
};

export default logger;