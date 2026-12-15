import { mockLlamaServer } from '../../demo/fixtures/llama-server.ts';
import { expect, test } from '@playwright/test';

test('desktop General settings can be reset after a change', async ({ page }) => {
	await mockLlamaServer(page);
	await page.goto('/');
	await page.getByLabel('Expand navigation').click();
	await page
		.getByRole('button', { name: /^Settings(\s|$)/ })
		.first()
		.click();

	const settings = page.getByRole('dialog', { name: 'Settings' });
	const message = settings.getByRole('textbox', { name: 'System message' });
	const reset = settings.getByRole('button', { name: 'Reset to default' });

	await expect(message).toHaveValue('');
	await expect(reset).toHaveCount(0);

	await message.fill('Custom prompt');
	await message.press('Tab');
	await expect(reset).toBeVisible();
	await reset.click();

	const confirmation = page.getByRole('alertdialog', { name: 'Reset Settings to Default' });

	await confirmation.getByRole('button', { name: 'Cancel' }).click();
	await expect(message).toHaveValue('Custom prompt');

	await reset.click();
	await confirmation.getByRole('button', { name: 'Reset to Default' }).click();
	await expect(message).toHaveValue('');
	await expect(reset).toHaveCount(0);
});
