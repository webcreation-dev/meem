import { serviceClient } from "./services";
import { userClient } from "./users";

export const ApiClient = {
  service: serviceClient,
  user: userClient,
};

export * from "./_axios";
// export * from "./_errors";
