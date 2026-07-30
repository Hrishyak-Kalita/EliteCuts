import { logger } from "./logger";

/**
 * =====================================================
 * Async Operation Wrapper
 * =====================================================
 *
 * Executes an async operation with
 * consistent logging and error handling.
 *
 * @param {string} scope
 * @param {Function} operation
 * @returns {Promise<any>}
 */

export const withAsyncOperation = async (
  scope,
  operation,
) => {
  try {
    logger.debug(scope, "Started");

    const result = await operation();

    logger.debug(scope, "Completed");

    return result;
  } catch (error) {
    logger.error(
      scope,
      error,
      "Failed",
    );

    throw error;
  }
};

export default withAsyncOperation;