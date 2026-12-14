# System Architecture and Component Boundaries

## Architecture Principles

- Use a single Git repository by default. Only the repository root may contain `.git/`.
- Component directories such as `web/`, `app/`, `cms/`, `backend/`, and `worker/` double as their framework roots. Keep manifests and lockfiles directly in those directories.
- Avoid wrapper directories named after the project or framework. Place shared code in `packages/` only when at least two components actually use it.
- The company baseline applies when the project leaves the technology unspecified. It includes Node.js 24 LTS, TypeScript, pnpm, Next.js, React Native with Expo, Payload CMS, NestJS, and PostgreSQL.
- If students select different technology to accommodate competition rules, an existing starter, hardware, licensing, or team skills, follow the approved selections in the [project profile](project-profile.md).
- The local Docker Compose project name is `skillaccess`.
- The primary Compose file must explicitly set the top-level `name: skillaccess`. Name services after their roles and generally let Compose assign container names.

## Approved Component

- `web/` is the web frontend. Its profile specifies `framework=Next.js`, `package_manager=pnpm`, and `technology_source=specified`.

## Directory Structure

The project uses the company's standard component roots without exceptions.

## Component and Trust Boundaries

- Enforce authorization at the trusted backend or platform boundary. Keep secrets, databases, critical external APIs, and high-risk operations at that boundary. Hiding a UI control alone provides no authorization.
- Update this document and the project profile and obtain approval before adding a component, changing a framework, runtime, or package manager, moving responsibilities, or creating an external service.

## Project Constraints

- Progress stays on the device. The project collects no personal data and connects to no paid services.

## Web Runtime and Data

- Next.js App Router generates a static export. The browser handles scenario data, answer checking, and the portfolio. The application has no server API or accounts.
- The `skillaccess.v1` storage key holds the language, interface preferences, drafts by task, completed practice records, and work card selections. On load, the app validates fields and practice records, then substitutes safe defaults or skips invalid entries. New drafts can include challenge status and the types and products involved in discrepancies. Completed records can include a challenge outcome. The same storage key remains in use, and newer fields stay unset in older records that lack them.
- If storage is unavailable, users can still practice and preview their work in the current page. A confirmation dialog lets users reset local data.
- Read-aloud uses the browser's Web Speech API and only voices the device reports as local. When no local voice is available, instructions remain on screen.
- The work card uses browser printing to export. In `portfolio.tsx`, the custom support preference (up to 80 characters) and its sharing permission stay in component state, separate from saved preset preferences. A blank preference cannot be shared. Editing it revokes permission, and leaving the portfolio clears the text. Users manage their own printed or saved copies.

## Checking, Recommendations, and Sharing

`differences` checks for item, quantity, expiration-date order, and change amount discrepancies. The app shows discrepancies when the learner checks their work and retains only the most recent check on screen. Recommendations use discrepancy types and product IDs, deduplicated within the attempt. The recommender excludes completed scenarios for the task, then ranks candidates by the number of matching discrepancy types, the number of matching products, and cyclic scenario order. Once the learner has completed every other scenario, it selects the next one for review.

A challenge draft records that the learner used support when they open a hint or fail a check. That status persists when they reopen the draft. Only results that pass the check are added to the portfolio. A newer result replaces the shareable record and clears the existing selection for that task. The choices to share the challenge outcome and next practice step stay on the current portfolio page and must be selected again after changing the record selection. The work card can show the concrete task result and the next scenario for the same task. Discrepancies remain in the practice flow.

## Offline Worksheets and Progress

`web/app/worksheet.tsx` uses the scenarios, dates, and answers from `web/lib/practice.ts` and lets learners change the task and scenario in the preview. The answer for Make change finds one valid combination of coins within the available till inventory. The answer section starts collapsed and collapses again after a scenario change. It prints in full with a fold line.

`scenarioFor` preserves the first three scenarios for each task and generates scenarios 4–12 deterministically. The same scenario number works in both languages and on paper. `worksheetVariant` searches from the next scenario for one with no online completion record and falls back to the next scenario when the learner has completed all the others. The preview selection and return location stay in memory. The browser handles printing without transmitting answers, work preferences, or results. Offline use refers to a printed worksheet or saved PDF. The website has no offline installation feature.

`countScenarios` counts distinct scenario numbers per task from validated online records without changing `skillaccess.v1`. Only the portfolio's record selection area shows how many scenarios the learner has completed. The work card uses the latest record for each task the learner selects.
