import { test, expect } from '@playwright/test';

test('case study page renders primary content', async ({ page }) => {
  await page.goto('http://localhost:5173/work/promptvault');
  await expect(page.locator('text=PromptVault')).toBeVisible();
  await expect(page.locator('text=PROBLEM')).toBeVisible();
  await expect(page.locator('text=MILESTONES')).toBeVisible();
});
