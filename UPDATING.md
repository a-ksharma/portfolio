# Updating Your Portfolio

All text, links, and project entries live in the `content/` folder. You do not need to edit any components when adding or updating content.

## Folder Map

- `content/site.ts`: Site URL (`siteUrl`), site title, and meta description.
- `content/profile.ts`: Name, hero headline, short bio, email, phone (`showPhone`), location, links, and optional resume path.
- `content/projects.ts`: Projects list (title, slug, summary, bullets, stack, `repoUrl1`, optional `repoUrl2`, optional `liveUrl`, screenshot path, featured flag, order).
- `content/experience.ts`: Work and internship experience.
- `content/education.ts`: Education entries.
- `content/dsa.ts`: DSA handles (`LEETCODE`, `TUF`, `CODOLIO`), GetLeet repo link, and LeetCode fallback values.
- `content/skills.ts`: Grouped skill lists.
- `content/certifications.ts`: Certificates and verification links.
- `public/projects/`: Folder for project screenshots (`.png`, `.jpg`, `.webp`).
- `public/Resume.pdf`: Location for your resume PDF.

Optional fields left empty (`""`) are hidden automatically so no broken images or dead buttons appear.

---

## 1. Add a New Project

1. (Optional) Copy your screenshot into `public/projects/`, for example `public/projects/my-agent.png`.
2. Open `content/projects.ts` and add a new object inside the `projects` array:

```ts
  {
    title: "My New Agent",
    slug: "my-new-agent",
    summary: "One or two sentences explaining what the project does.",
    whatIBuilt: [
      "First concrete thing you built or designed.",
      "Second concrete thing you built or deployed.",
    ],
    stack: ["Python", "FastMCP", "Docker"],
    repoUrl1: "https://github.com/a-ksharma/my-new-agent",
    repoUrl2: "",
    liveUrl: "",
    image: "/projects/my-agent.png",
    imageAlt: "Screenshot of My New Agent interface",
    featured: true,
    order: 1,
  },
```

- Set `featured: true` to pin the project in the main Projects section, or `featured: false` to place it under Other projects.
- Change `order` (`1`, `2`, `3`, ...) to control display order.
- Use `repoUrl2` only when a single listing covers two repositories (leave `""` otherwise).
- Leave `image: ""` or `liveUrl: ""` empty if you do not have one yet.

---

## 2. Add or Update an Experience Entry

Open `content/experience.ts` and add or edit an object inside the `experiences` array:

```ts
  {
    role: "Software Engineering Intern",
    company: "Company Name",
    location: "City, India",
    startDate: "May 2026",
    endDate: "Jul 2026",
    bullets: [
      "Built an internal API service in Python and FastAPI.",
      "Wrote automated tests and packaged the service with Docker.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
  },
```

---

## 3. Update Skills, Certifications, or DSA Settings

- **Skills:** Open `content/skills.ts` and edit any `items` array or add a new `{ category: "...", items: [...] }` group.
- **Certifications:** Open `content/certifications.ts` and add or update an entry (`verificationUrl: ""` hides the Verify link).
- **DSA Practice:** Open `content/dsa.ts` to update `LEETCODE`, `TUF`, `CODOLIO`, `getLeetRepo`, or `leetcodeFallback`.

---

## 4. Add or Replace Your Resume PDF

1. Save your PDF as `public/Resume.pdf` (case-sensitive on Linux/Vercel; overwrite the existing file whenever you update your resume).
2. `content/profile.ts` points to `resumePath: "/Resume.pdf"` with `showResumeAction: true`, so the `"View resume"` link in the hero opens it directly.
3. To hide the hero link without deleting the PDF, set `showResumeAction: false` in `content/profile.ts`.

---

## 5. Update Your Domain or Check Before Pushing

When you connect a custom domain in Vercel later, update `siteUrl` in `content/site.ts` (or set `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings).

Before pushing changes, verify types, lint, and the production build:

```bash
npm run lint
npm run build
```
