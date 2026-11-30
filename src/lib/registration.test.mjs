import { expect, test } from "bun:test";

for (const path of ["/register", "/registration"]) {
  test(`${path} uses HTTP 301 and stays on the current origin`, async () => {
    const response = await fetch(`http://localhost:8080${path}`, { redirect: "manual" });
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("/contact");
  });
}