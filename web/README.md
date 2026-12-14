# SkillAccess Web Frontend

The web frontend provides retail practice, offline worksheets, learning settings, and a practice portfolio. The browser handles practice data and work card selections. The site opens in English on first use, with a switch to Traditional Chinese.

## Technology

- Next.js App Router, TypeScript, Node.js 24, and pnpm
- The package manifest is `package.json`. The application entry point is `app/page.tsx`.

## Local Development

From `web/`, run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4311](http://localhost:4311/).

## Quality Checks and Build

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The build writes the static site to `out/`. To inspect it locally, run `python3 -m http.server 4311 --bind localhost --directory out`.

## Navigation and Focus

- Navigation and practice steps first move focus with `preventScroll`. If the target heading is outside the viewport, the app scrolls directly to it. The app does not enable global smooth scrolling.
- When learners enter practice from home and return via **All practice** or from the portfolio, the app attempts to restore their prior scroll position and the button that opened practice. **Choose a task** deliberately moves to the task list.
- The main content and practice steps use a 160 ms fade and a 4px offset on transitions. Changes to quantities, hints, or inputs leave the transition alone. Reduced-motion and print modes disable it.
- Learners can open **Offline worksheets** from home or select **Try another scenario on paper** from the completion screen. Returning restores the previous location and focus. Switching languages in the preview preserves the selected task and scenario.

## Checking Work and Switching Scenarios

- **Check my work** shows itemized feedback for missing or extra quantities, items outside the order, out-of-order products, and differences in change. The most recent feedback remains visible for learners to work through and check again.
- After completion, the app shows a recommended scenario for the same task and explains its choice. It prefers scenarios that are still incomplete and cover the same kinds of discrepancies, favoring matching products when discrepancy types tie. It proceeds in cyclic scenario order when there is no suitable match. After all other scenarios are complete, it offers another one for review.
- **Start an independent challenge** opens the work step of another scenario directly. Learners keep their support preferences and can still read or listen to the instructions. Hints start collapsed. A first-check pass is recorded when the first check succeeds without an opened hint. Opening a hint or getting corrective feedback leads to a pass with support once the learner corrects the work. Ordinary practice and older records retain their original completion information.

## Offline Worksheets and the Portfolio

- The five tasks have 12 scenarios each, for a total of 60. Online practice and worksheets share the same prompts and numbering. The first three scenarios preserve the original content, and the last nine follow deterministic generation rules. Existing drafts and records remain usable.
- After completing a scenario online, learners can open a worksheet for another scenario of the same task. The app prefers one they have yet to complete. Use **Retail task** and **Scenario number** to choose directly or **Next scenario** to move through the list. Use **Print / Save PDF** for a single A4 page.
- Learners can practice independently with items they have on hand, paper, and a pen. They can reveal the answer in the preview or fold back the bottom of the printed sheet along the dashed line to hide it. Turn off browser headers and footers in the print dialog if the browser adds them.
- Worksheets leave space for handwritten work. The website collects no paper answers. Previewing, changing scenarios, and printing leave **My work** unchanged. The site counts distinct completed online scenarios and shows those counts only in the app. The work card shows selected scenario numbers, concrete results, and work support preferences. Learners can opt into **Share how I completed the challenge** and **Share my next practice step** separately. Changing the record selection clears both. Completing a newer scenario also clears that task's record selection so learners can opt in to sharing the new result. The app uses check discrepancies for personal corrections and recommendations.
- In **My work**, learners can write their own workplace support preference, up to 80 characters. The text stays in memory only on the current portfolio page and clears when they leave or reset. It appears in the work card preview and printout after they opt in. Editing the sentence requires them to opt in again.

## Environment Variables and Deployment

The project requires no environment variables and has no deployment. See the [system architecture](../docs/architecture.md) for data handling and the limits of voice support.
