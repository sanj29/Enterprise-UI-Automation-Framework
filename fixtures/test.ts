import { test as base, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

type PortfolioFixtures = {
  todoPage: TodoPage;
};

export const test = base.extend<PortfolioFixtures>({
  todoPage: async ({ page }, use) => {
    await use(new TodoPage(page));
  },
});

export { expect };
