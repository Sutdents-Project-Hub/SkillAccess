# Project Scope and Verification

## Project Summary

SkillAccess helps young people practice retail tasks with the support they prefer and choose which samples of their work to share.

## Current Goals

- Competition and demo stage. The team completed registration for NFTE WSI 2026–2027. Advancement and judging results are unavailable.
- Learners can read instructions and practice at their own pace, with no timer. They choose which practice results and workplace support preferences to share.

## Scope

- Learners can practice picking an order, arranging a shelf, restocking inventory, making change, and checking a dispatch. Each task has 12 scenarios. Learners can check individual items, correct their work, and then try another scenario for the same task.
- Independent challenges separately record a first-check pass and a pass after using a hint or check feedback. Older records retain their original completion information.
- Offline worksheets use the same five tasks and scenario numbers. When opened from a completion screen, a worksheet prioritizes a different scenario the learner has yet to complete online. Learners can change the scenario, preview the answer section, and print. They can practice with items they have on hand, with no online record created.
- Support preferences include language, larger text, high contrast, shorter instructions, and read-aloud using a local voice when available on the device.
- The practice portfolio keeps results that pass the check and shows the number of distinct scenarios completed for each task. Learners can select the latest concrete result for each task and their work support preferences, optionally include the challenge outcome and next practice step, and print or save the card as a PDF. They can also write their own sentence. It appears on the card only after they opt in and clears when they leave the portfolio.

## Project Boundaries

- Progress stays on the device. The project collects no personal data and connects to no paid services.
- Accounts, payments, personal data processing, live operations, production data, and external services require explicit confirmation before entering scope.
- Add components, shared packages, or infrastructure only when a real need calls for them.

## Verification Criteria

- Check the main user flows, error scenarios, resulting data, and the results of the project's quality commands.
- For items that require manual verification, record the steps, expected results, and limitations.

### Prior Verification

On December 13, 2026, a Chromium check of the three-scenario-per-task version switched the worksheets between Traditional Chinese and English at a 320px viewport with larger text and high contrast enabled. The check produced 30 PDFs across the five tasks, three scenarios per task, and two languages. Each was a single A4 page with an answer section. Previewing added no online record, and returning restored focus to the control that opened the worksheet. A separate 390px test of Pick an order showed feedback when one oat milk was missing. After correction, the app showed 1 of 3 scenarios completed. The print check confirmed that the selected output omitted unchecked preferences and scenario counts.

After the bank expanded to 60 scenarios, 21 unit tests covered solutions across all 60, scenario numbering, drafts, and compatibility with older records. A Chromium run at 390px completed Pick an order scenario 1, opened the worksheet directly at scenario 2, and verified that focus returned to the original button. At 320px, scenario 12 printed as a single A4 page. At 1280px, Tab, 4, and Enter selected scenario 4. The work card PDF excluded the test sentence before opt-in and included it after opt-in. Editing cleared the sharing selection, and leaving and reopening the portfolio cleared the sentence. The first two Arrange a shelf scenarios use different dates but have the same correct order.

After independent challenges were added, 26 unit tests passed. In Chromium at 390px with the Traditional Chinese interface, the tester replaced strawberry jam with lemon soda in Pick an order scenario 1. The check showed both discrepancies even though the total count matched. After correction, the app recommended scenario 12 and recorded a first-check challenge pass separately. In English at 320px, with larger text, high contrast, and reduced motion, the tester used the keyboard and confirmed that hint use persisted after reopening the attempt. In English at 1280px, the tester checked two change discrepancies and selected paper scenario 4 with Space, 4, and Enter. Chromium produced one single-page A4 worksheet PDF in each language. Changing the selected task or deselecting and reselecting it required the tester to select the challenge outcome and next practice step again for both the preview and PDF. With manually created records for all 12 scenarios, the tester confirmed that another scenario could still be selected for review and that repeating a scenario did not increase the distinct count.

Physical printers, assistive technology, physical phones, learning outcomes with participants, and employment outcomes remain untested. The recorded findings apply to the conditions described above.

## Open Questions

- Before a pilot, confirm the setting, the kinds of prompts learners need, the practice materials, and the printed worksheet size. See the [competition research](competition.md).

## Interface

- The site opens in English on first use. Users can switch to Traditional Chinese.

## English edition checks (December 14, 2026)

Lint, type checking, all 27 unit tests and the static build passed. With the browser locale set to Traditional Chinese, a fresh Chrome session opened in English at viewport widths of 320 and 1440 pixels. Switching to Traditional Chinese worked at both widths without horizontal overflow. The selected language survived a reload in the same browser.

At a 390-pixel viewport, Chrome exported the first order-picking worksheet in English on one A4 page. These checks cover browser output only. Physical printing and participant outcomes remain unverified.
