import * as userRepository from "../repositories/userRepository";

import { withAsyncOperation } from "../lib/withAsyncOperation";

const SERVICE = "ProfileService";

/* -------------------------------------------------------------------------- */
/*                                   READ                                     */
/* -------------------------------------------------------------------------- */

export const getProfile = (
  userId,
) =>
  withAsyncOperation(
    `${SERVICE}:getProfile`,
    () =>
      userRepository.getUserById(
        userId,
      ),
  );

/* -------------------------------------------------------------------------- */
/*                                  UPDATE                                    */
/* -------------------------------------------------------------------------- */

export const updateProfile = (
  userId,
  updates,
) =>
  withAsyncOperation(
    `${SERVICE}:updateProfile`,
    async () => {
      await userRepository.updateUser(
        userId,
        {
          ...updates,
          updatedAt:
            new Date().toISOString(),
        },
      );
    },
  );

/* -------------------------------------------------------------------------- */
/*                              REALTIME                                      */
/* -------------------------------------------------------------------------- */

export const subscribeProfile = (
  userId,
  onData,
  onError,
) =>
  userRepository.subscribeToUser(
    userId,
    onData,
    onError,
  );