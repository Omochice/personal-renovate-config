import { describe, expect, it } from "vitest";
import { extractCurrentValue } from "./preset";

const extract = (content: unknown) =>
	extractCurrentValue("schema/devbox.json", "jetify-com/devbox", content);

describe("devbox $schema", () => {
	it("extracts the version from the raw.githubusercontent.com URL", async () => {
		expect(
			await extract({
				$schema:
					"https://raw.githubusercontent.com/jetify-com/devbox/0.16.0/.schema/devbox.schema.json",
			}),
		).toBe("0.16.0");
	});

	it("extracts nothing when $schema is absent", async () => {
		expect(await extract({ packages: [] })).toBeUndefined();
	});
});
