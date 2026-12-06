import { describe, expect, it } from "vitest";
import { extractCurrentValue } from "./preset";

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
		expect(
			await extractCurrentValue("schema/oxc.json", name, { $schema: url }),
		).toBe(version);
	});

	it("extracts nothing when $schema is absent", async () => {
		expect(
			await extractCurrentValue("schema/oxc.json", name, { rules: {} }),
		).toBeUndefined();
	});

	it("extracts nothing from a local schema path", async () => {
		expect(
			await extractCurrentValue("schema/oxc.json", name, {
				$schema: `./node_modules/${name}/configuration_schema.json`,
			}),
		).toBeUndefined();
	});
});
