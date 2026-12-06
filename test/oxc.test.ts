import { readFileSync } from "node:fs";
import jsonata from "jsonata";
import { describe, expect, it } from "vitest";

interface CustomManager {
	depNameTemplate: string;
	matchStrings: string[];
}

const preset: { customManagers: CustomManager[] } = JSON.parse(
	readFileSync(new URL("../schema/oxc.json", import.meta.url), "utf8"),
);

async function extractCurrentValue(
	depName: string,
	content: unknown,
): Promise<unknown> {
	const manager = preset.customManagers.find(
		(m) => m.depNameTemplate === depName,
	);
	if (manager === undefined) {
		throw new Error(`no custom manager for ${depName}`);
	}
	const result = await jsonata(manager.matchStrings[0]).evaluate(content);
	return result?.currentValue;
}

describe.each([
	{ name: "oxlint", version: "1.96.0" },
	{ name: "oxfmt", version: "0.81.0" },
])("$name $schema", ({ name, version }) => {
	it.each([
		[
			"an oxc release tag",
			`https://raw.githubusercontent.com/oxc-project/oxc/${name}_v${version}/npm/${name}/configuration_schema.json`,
		],
		["unpkg", `https://unpkg.com/${name}@${version}/configuration_schema.json`],
		[
			"jsDelivr",
			`https://cdn.jsdelivr.net/npm/${name}@${version}/configuration_schema.json`,
		],
	])("extracts the version from %s URL", async (_, url) => {
		expect(await extractCurrentValue(name, { $schema: url })).toBe(version);
	});

	it("extracts nothing when $schema is absent", async () => {
		expect(await extractCurrentValue(name, { rules: {} })).toBeUndefined();
	});

	it("extracts nothing from a local schema path", async () => {
		expect(
			await extractCurrentValue(name, {
				$schema: `./node_modules/${name}/configuration_schema.json`,
			}),
		).toBeUndefined();
	});
});
