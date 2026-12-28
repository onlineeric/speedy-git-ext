/** The Search panel: words, a phrase, and a search without results. */
export const editor = { width: 1240, height: 760 };

export default async function search({ page, graph, camera }) {
  await graph.getByTitle('Search commits').click();
  const box = graph.getByPlaceholder('Search commits (Ctrl+F)');
  await box.fill('alice newsletter');
  await graph.getByText(/^1 of \d+$/).waitFor();
  await camera.graph('words', { height: 520 });

  await box.fill('"address form"');
  await graph.getByText('1 of 1').waitFor();
  await camera.graph('phrase', { height: 560 });
}
