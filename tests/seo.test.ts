import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { structuredData } from "../src/data/schema";
import { SITE_URL, site } from "../src/data/site";

const [website, profile] = structuredData(new Date("2026-11-05T00:00:00Z"))["@graph"];
const person = profile.mainEntity;

describe("search metadata", () => {
  test("title and description lead with the full name and fit a result", () => {
    expect(site.title.startsWith(site.name)).toBe(true);
    expect(site.description.startsWith(site.name)).toBe(true);
    expect(site.title.length).toBeLessThanOrEqual(60);
    expect(site.description.length).toBeLessThanOrEqual(160);
  });

  test("the profile page is about one person, tied to their public accounts", () => {
    expect(profile["@type"]).toBe("ProfilePage");
    expect(person.name).toBe(site.name);
    expect(person.sameAs).toEqual([site.links.github, site.links.linkedin, site.links.fide]);
  });

  test("the site's publisher resolves to that person", () => {
    expect(website.publisher["@id"]).toBe(person["@id"]);
    expect(profile.isPartOf["@id"]).toBe(website["@id"]);
  });

  test("the schema image ships with the site", () => {
    expect(person.image.startsWith(`${SITE_URL}/`)).toBe(true);
    expect(existsSync(`public/${person.image.slice(SITE_URL.length + 1)}`)).toBe(true);
  });
});
