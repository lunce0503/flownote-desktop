export async function clickWorkspaceAction(page, name) {
  const action = page.getByRole('button', { name, exact: true });
  const overflow = page.getByRole('button', { name: '작업 공간 더보기', exact: true });
  await action.or(overflow).first().waitFor();
  if (await overflow.isVisible()) {
    await overflow.click();
    await page.getByRole('dialog', { name: '작업 공간 더보기', exact: true }).getByRole('button', { name, exact: true }).click();
  } else await action.first().click();
}
