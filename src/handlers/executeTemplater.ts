import { App, MarkdownView, TFile } from "obsidian";
import templater from "../templater";

export const executeTemplater = async (
  app: App,
  insert: TFile,
): Promise<void> => {
  const activeView = app.workspace.getActiveViewOfType(MarkdownView);
  const file = activeView.file;

  const runTemplater = await templater(app, insert, file);
  const content = await app.vault.read(insert);
  await runTemplater(content);
};