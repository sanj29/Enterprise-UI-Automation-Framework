import { test, expect } from '../../fixtures/test';

test.describe('Todo application | UI regression', () => {
  test.beforeEach(async ({ todoPage }) => {
    await todoPage.open();
  });

  test('adds a new todo item', async ({ todoPage }) => {
    await todoPage.addTodo('Prepare freelance portfolio');
    await todoPage.expectTodoTitles(['Prepare freelance portfolio']);
  });

  test('marks a todo item as completed', async ({ todoPage }) => {
    await todoPage.addTodo('Review Playwright framework');
    await todoPage.completeTodo('Review Playwright framework');
    await expect(todoPage.todoItem('Review Playwright framework')).toHaveClass(/completed/);
  });

  test('filters completed and active items', async ({ todoPage, page }) => {
    await todoPage.addTodo('Completed task');
    await todoPage.addTodo('Active task');
    await todoPage.completeTodo('Completed task');

    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoPage.todoItems).toHaveCount(1);
    await todoPage.expectTodoTitles(['Completed task']);

    await page.getByRole('link', { name: 'Active' }).click();
    await expect(todoPage.todoItems).toHaveCount(1);
    await todoPage.expectTodoTitles(['Active task']);
  });

  test('persists todo items after a page reload', async ({ todoPage, page }) => {
    await todoPage.addTodo('Persist this task');
    await page.reload();
    await todoPage.expectTodoTitles(['Persist this task']);
  });
});
