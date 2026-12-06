import { describe, expect, it } from "vitest";
import { extractCurrentValue } from "./preset";

const extract = (content: unknown) =>
	extractCurrentValue("schema/biomejs.json", "@biomejs/biome", content);

describe("biome $schema", () => {
	it("extracts the version from the biomejs.dev URL", async () => {
		expect(
			await extract({
				$schema: "https://biomejs.dev/schemas/2.6.9/schema.json",
			}),
		).toBe("2.6.9");
	});

	it("extracts nothing when $schema is absent", async () => {
		expect(await extract({ formatter: {} })).toBeUndefined();
	});
});
