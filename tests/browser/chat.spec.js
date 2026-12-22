import { expect, test } from "@playwright/test";

import { AppDriver } from "./helpers/app-driver.js";
import { buildProgressThrough } from "./helpers/curriculum-test-utils.js";

const SERVER = "http://127.0.0.1:11434";

// Answers in place of a real model app. The page's own security rules still
// apply, so this also proves that a local address is allowed.
async function fakeModel(page, { online = true } = {}) {
  const requests = [];
  await page.route(`${SERVER}/**`, async (route) => {
    const request = route.request();
    const headers = {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "*",
    };
    if (!online) return route.abort("connectionrefused");
    if (request.method() === "OPTIONS")
      return route.fulfill({ status: 204, headers });
    if (request.url().endsWith("/v1/models"))
      return route.fulfill({ headers, json: { data: [{ id: "small:3b" }] } });
    requests.push(request.postDataJSON());
    const events = ["Use ", "`-`", " here."].map(
      (content) =>
        `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`,
    );
    return route.fulfill({
      headers: { ...headers, "content-type": "text/event-stream" },
      body: `${events.join("")}data: [DONE]\n\n`,
    });
  });
  return requests;
}

test("connect a local model and ask about a wrong answer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const requests = await fakeModel(page);
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(1) });
  await app.waitForPython();
  await app.goToLevel(1);
  await app.setEditorCode("print(98456 + 45000)");
  expect((await app.runCode()).status).toBe("failed");

  const chat = page.locator(".chat-panel");
  await chat.getByRole("button", { name: "Find models" }).click();
  await chat.getByRole("button", { name: "Connect", exact: true }).click();
  await app.feedbackHost.getByRole("button", { name: "Ask the chat" }).click();
  await expect(chat.locator(".chat-log")).toContainText("Use - here.");

  const [request] = requests;
  expect(request.model).toBe("small:3b");
  expect(request.messages[0].content).toContain("print(98456 + 45000)");
  expect(request.messages[0].content).toContain("143456");

  await page.reload();
  await expect(chat.getByRole("textbox")).toBeVisible();
  await expect(chat.getByRole("button", { name: "Find models" })).toHaveCount(
    0,
  );
});

test("explains what to check when the model app is not running", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await fakeModel(page, { online: false });
  const app = new AppDriver(page);
  await app.open({ seedState: buildProgressThrough(1) });
  await app.goToLevel(1);
  const chat = page.locator(".chat-panel");
  await chat.getByRole("button", { name: "Find models" }).click();
  await expect(chat.getByRole("alert")).toContainText("Nothing answered");
  await expect(chat.getByRole("alert")).toContainText("Ollama");
});
