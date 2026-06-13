import { describe, expect, it } from "vitest";
import { loginWithCredentials } from "./auth.service";

describe("auth service", () => {
  it("returns the authenticated user from login credentials", async () => {
    const user = await loginWithCredentials({
      email: "john.doe@formacao.dev",
      password: "123456",
    });

    expect(user).toEqual({
      id: "1",
      name: "John Doe",
      email: "john.doe@formacao.dev",
    });
  });
});
