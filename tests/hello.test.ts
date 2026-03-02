import {describe, it, expect} from "bun:test";
import { sayHello } from "../hello";

describe("Hello Module", () => {
    it("should return hello in string", () => {
        expect(sayHello("Budi")).toBe("Hello, Budi");
        expect(sayHello("Agus")).toContain("Hello, Agus");
    });
});