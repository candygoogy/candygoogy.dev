import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every address in the content is a public https link: these go into the
// pages, the feed and the terminal cards, so a mistyped javascript: or data:
// (or a plain http:) fails the build rather than ships.
const link = () => z.url({ protocol: /^https$/ });

// One Markdown file per project. Adding a project means adding one file (and,
// for products, one image folder). The build fails on a missing or bad field.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string().min(1),
        // One short line for the hero index, under the name (only there).
        blurb: z.string().min(1).max(64),
        // Listed in the hero index, a shortlist of one to four (Hero.astro).
        // Every project keeps its row in the list below either way. Not
        // the same as featuredProject, the one that gets the band.
        featured: z.boolean().default(false),
        // One or two sentences: the band lede or the website row.
        summary: z.string().min(1).max(320),
        // "product" = candygoogy's own work (gets images and a band/page);
        // "side" = a smaller own project (a text row, no page);
        // "website" = built for a client or employer (text row).
        kind: z.enum(["product", "side", "website"]),
        status: z.enum(["live", "in-progress", "archived"]),
        date: z.coerce.date(),
        // "Built with": what was built and shipped for it, in this order:
        // the main part's language, framework and core library, then its
        // own website's framework (not its language), then where it's
        // hosted. No version numbers. A library only when it is the core
        // of the tool (js-yaml, exifr).
        stack: z.array(z.string().min(1)).min(1),
        role: z.string().min(1).optional(),
        // The site shows the higher of this and the latest published release,
        // so bump it only once the release is published.
        version: z.string().min(1).optional(),
        // owner/repo on GitHub, for the latest release tag.
        repo: z
          .string()
          .regex(/^[\w.-]+\/[\w.-]+$/)
          .optional(),
        license: z.string().min(1).optional(),
        runsOn: z.string().min(1).optional(),
        // For the product page's structured data: the systems it runs on,
        // as free text, and its kind of app, from the schema.org values
        // Google lists for SoftwareApplication.
        os: z.string().min(1).default("Windows 10, Windows 11"),
        category: z
          .enum([
            "GameApplication",
            "SocialNetworkingApplication",
            "TravelApplication",
            "ShoppingApplication",
            "SportsApplication",
            "LifestyleApplication",
            "BusinessApplication",
            "DesignApplication",
            "DeveloperApplication",
            "DriverApplication",
            "EducationalApplication",
            "HealthApplication",
            "FinanceApplication",
            "SecurityApplication",
            "BrowserApplication",
            "CommunicationApplication",
            "DesktopEnhancementApplication",
            "EntertainmentApplication",
            "MultimediaApplication",
            "HomeApplication",
            "UtilitiesApplication",
            "ReferenceApplication",
          ])
          .default("UtilitiesApplication"),
        // The command it runs as, when that isn't its name (Install diff
        // is idiff), named once in its facts.
        command: z.string().min(1).optional(),
        story: z
          .object({
            why: z.string().min(1),
            hard: z.string().min(1),
            promise: z.string().min(1),
          })
          .optional(),
        links: z.object({
          live: link().optional(),
          source: link().optional(),
        }),
        // Screenshots, each in its light version, shown in both themes
        // (components/Shot.astro).
        images: z
          .array(
            z.object({
              light: image(),
              alt: z.string().min(1),
              caption: z.string().min(1),
              // Optional phone crop: a readable detail of the shot, served
              // on narrow screens instead.
              phone: z.object({ light: image() }).optional(),
            }),
          )
          .default([]),
        // A real receipt, shown as an example on a product's page: what was
        // installed, how, and its lines group by group. Each line starts
        // with its mark (✓, ⚠, ✗ or ·) and keeps the receipt's own words.
        receipt: z
          .object({
            title: z.string().min(1),
            how: z.string().min(1).optional(),
            groups: z
              .array(
                z.object({
                  label: z.string().min(1),
                  lines: z.array(z.string().regex(/^[✓⚠✗·] \S/u)).min(1),
                }),
              )
              .min(1),
            caption: z.string().min(1).optional(),
            href: link().optional(),
          })
          .optional(),
        // The project page's own sections (products only).
        page: z
          .object({
            // The two section headings, for a product that doesn't check
            // things or make a receipt.
            checksTitle: z.string().min(1).default("What it checks"),
            usesTitle: z
              .string()
              .min(1)
              .default("What you can do with the receipt"),
            // The band's link to this page. Left out, it says what the
            // product checks.
            bandLink: z.string().min(1).optional(),
            checks: z
              .array(
                z.object({ name: z.string().min(1), text: z.string().min(1) }),
              )
              .min(1),
            checksNote: z.string().min(1).optional(),
            uses: z
              .array(
                z
                  .object({
                    text: z.string().min(1),
                    // Index into images: this use's screenshot, shown beside it.
                    shot: z.number().int().min(0).optional(),
                    // A phrase in the text that links out, as written there.
                    link: z
                      .object({ text: z.string().min(1), href: link() })
                      .optional(),
                  })
                  .refine((u) => !u.link || u.text.includes(u.link.text), {
                    message: "link.text must appear in text, as written there.",
                    path: ["link", "text"],
                  }),
              )
              .min(1),
            privacy: z.string().min(1),
            // Left out until it's written: the page then shows privacy alone.
            learned: z.string().min(1).optional(),
          })
          .optional(),
        draft: z.boolean().default(false),
        // false keeps it out of /map.json until it has a station on the map
        // (map.candygoogy.dev shows an id it hasn't placed as a plain box).
        onMap: z.boolean().default(true),
      })
      .refine((p) => p.kind === "product" || p.images.length === 0, {
        message: "Only products have images; rows are text only.",
        path: ["images"],
      })
      .refine((p) => p.kind !== "product" || p.story !== undefined, {
        message: "Products need a story (why, hard, promise).",
        path: ["story"],
      })
      // A use's shot is checked here, where the images are in view: past
      // the last one, the page would drop its screenshot without a word.
      .superRefine((p, ctx) => {
        p.page?.uses.forEach((u, i) => {
          if (u.shot !== undefined && u.shot >= p.images.length) {
            ctx.addIssue({
              code: "custom",
              message: `shot ${u.shot} is past the images: there are ${p.images.length}, numbered from 0.`,
              path: ["page", "uses", i, "shot"],
            });
          }
        });
      }),
});

// One Markdown file per experiment: a small tool on its own subdomain,
// listed on /experiments.
const experiments = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/experiments" }),
  schema: z.object({
    name: z.string().min(1),
    blurb: z.string().min(1).max(64),
    summary: z.string().min(1).max(320),
    url: link(),
    // Its folder on GitHub.
    source: link(),
    date: z.coerce.date(),
    status: z.enum(["live", "retired"]),
    stack: z.array(z.string().min(1)).min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, experiments };
