import { test, expect } from "@playwright/test";

const API_BASE = (process.env.E2E_BASE_URL || "http://todo-frontend:5173") + "/api/todos";

const clearTodos = async () => {
  const res = await fetch(API_BASE);
  const todos = await res.json();
  for (const todo of todos) {
    await fetch(`${API_BASE}/${todo.id}`, { method: "DELETE" });
  }
};

test.describe("Todo App E2E", () => {
  test.beforeEach(async ({ page }) => {
    await clearTodos();
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText("Todo App");
  });

  test("should display empty state initially", async ({ page }) => {
    await expect(page.getByTestId("empty-message")).toBeVisible();
    await expect(page.getByTestId("empty-message")).toHaveText(
      "No todos yet. Add one above!",
    );
  });

  test("should create a new todo", async ({ page }) => {
    await page.getByTestId("todo-input").fill("Buy groceries");
    await page.getByTestId("todo-submit").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByTestId("todo-title")).toHaveText("Buy groceries");
    await expect(page.getByTestId("empty-message")).not.toBeVisible();
  });

  test("should toggle todo completion", async ({ page }) => {
    await page.getByTestId("todo-input").fill("Toggle me");
    await page.getByTestId("todo-submit").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);

    const checkbox = page.getByTestId("todo-checkbox");
    await expect(checkbox).not.toBeChecked();

    await checkbox.click();
    await expect(checkbox).toBeChecked();

    await checkbox.click();
    await expect(checkbox).not.toBeChecked();
  });

  test("should delete a todo", async ({ page }) => {
    await page.getByTestId("todo-input").fill("Delete me");
    await page.getByTestId("todo-submit").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);

    await page.getByTestId("todo-delete").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(0);
    await expect(page.getByTestId("empty-message")).toBeVisible();
  });

  test("should create multiple todos and manage them", async ({ page }) => {
    await page.getByTestId("todo-input").fill("First todo");
    await page.getByTestId("todo-submit").click();

    await page.getByTestId("todo-input").fill("Second todo");
    await page.getByTestId("todo-submit").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(2);

    const checkboxes = page.getByTestId("todo-checkbox");
    await checkboxes.first().click();

    await expect(checkboxes.first()).toBeChecked();
    await expect(checkboxes.last()).not.toBeChecked();

    await page.getByTestId("todo-delete").first().click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);
  });

  test("should not submit empty todo", async ({ page }) => {
    await expect(page.getByTestId("todo-submit")).toBeDisabled();

    await page.getByTestId("todo-input").fill("   ");
    await expect(page.getByTestId("todo-submit")).toBeDisabled();
  });

  test("should clear input after adding todo", async ({ page }) => {
    await page.getByTestId("todo-input").fill("New todo");
    await page.getByTestId("todo-submit").click();

    await expect(page.getByTestId("todo-input")).toHaveValue("");
  });
});
