export async function selectNoteView(page, name) {
  const menu = page.getByRole('dialog', { name: '보기 설정', exact: true });
  if (!await menu.isVisible()) await page.getByRole('button', { name: '보기 설정', exact: true }).click();
  await menu.getByRole('button', { name, exact: true }).click();
}
