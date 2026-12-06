import { readFileSync } from "node:fs";
import jsonata from "jsonata";

interface CustomManager {
	depNameTemplate: string;
	matchStrings: string[];
}

/**
 * Evaluate a preset's jsonata custom manager against a parsed config file, the way Renovate's jsonata manager does.
 *
 * @param presetPath Path of the preset relative to the repository root, such as `schema/oxc.json`.
 * @param depName The `depNameTemplate` that selects the custom manager within the preset.
 * @param content The parsed contents of the file the manager would read.
 * @returns The extracted `currentValue`, or `undefined` when nothing is extracted.
 * @throws {Error} When the preset has no custom manager for `depName`.
 */
export async function extractCurrentValue(
	presetPath: string,
	depName: string,
	content: unknown,
): Promise<unknown> {
	const preset: { customManagers: CustomManager[] } = JSON.parse(
		readFileSync(new URL(`../${presetPath}`, import.meta.url), "utf8"),
	);
	const manager = preset.customManagers.find(
		(m) => m.depNameTemplate === depName,
	);
	if (manager === undefined) {
		throw new Error(`no custom manager for ${depName} in ${presetPath}`);
	}
	const result = await jsonata(manager.matchStrings[0]).evaluate(content);
	return result?.currentValue;
}
