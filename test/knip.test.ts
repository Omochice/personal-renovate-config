import { describe, expect, it } from "vitest";
import { extractCurrentValue } from "./preset";

const extract = (content: unknown) =>
	extractCurrentValue("schema/knip.json", "knip", content);

describe("knip $schema", () => {
	it.each([
		["unpkg", "https://unpkg.com/knip@5.61.0/schema.json", "5.61.0"],
		[
			"unpkg JSONC",
			"https://unpkg.com/knip@5.61.0/schema-jsonc.json",
			"5.61.0",
		],
		[
			"jsDelivr",
			"https://cdn.jsdelivr.net/npm/knip@5.61.0/schema.json",
			"5.61.0",
		],
		["a major-only unpkg", "https://unpkg.com/knip@5/schema.json", "5"],
	])("extracts the version from %s URL", async (_, url, version) => {
		expect(await extract({ $schema: url })).toBe(version);
	});

	it("extracts nothing when $schema is absent", async () => {
		expect(await extract({ entry: [] })).toBeUndefined();
	});

	it("extracts nothing from a local schema path", async () => {
		expect(
			await extract({ $schema: "./node_modules/knip/schema.json" }),
		).toBeUndefined();
	});
});
