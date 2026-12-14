<p align="center">
  <img src="docs/logo.png" width="200" alt="SkillAccess · Skills Without Barriers">
</p>

# SkillAccess

**Practice retail tasks at your own pace and decide which skills to share.**

[Read the two-page brief (PDF)](docs/brief.pdf) · [繁體中文家長導讀](docs/family.zh-TW.md)

Registered for the **NFTE World Series of Innovation 2026–2027 · Impact League**<br>
Fifth Third Bank Skills for Success Challenge · SDG 4 Quality Education

## Three items, one wrong order

A customer wants two bottles of oat milk and a jar of strawberry jam. You pick two bottles of oat milk and a lemon soda. The item count is right. Would you send the order?

SkillAccess lets young people preparing for their first retail job check their work one item at a time. It flags both the missing jam and the extra soda. After correcting the basket, learners can try a different order that tests the same skill.

### From a practice screen to a shop counter

- **Choose how to read the instructions.** Larger text, high contrast, shorter prompts and on-device speech help learners with different access needs. Speech depends on the voices installed on the device.
- **Try a new order away from the screen.** Each of five tasks has 12 scenarios. Practice picking, stocking shelves, replenishing inventory, making change or checking orders. Print a worksheet, fold back the answer key and use everyday objects as products.
- **Ask for support in your own words.** Learners choose which results to put on a printable card. They can add a request such as “Please show me once, then let me try.”

> **For families** · If the next order also has three items, what would you check before packing it?

### Who sees the results?

Progress stays in the current browser. A custom request appears on the card only when selected and clears when the learner leaves the results page. Nothing is sent automatically to a teacher or employer. The card records practice and does not certify job readiness.

## Explore the project

The working prototype runs locally and has no public deployment. It opens in English on first use and supports Traditional Chinese. The proposed pilot has not yet been conducted.

[Research and pilot design](docs/competition.md) · [Features and verification](docs/project-overview.md) · [Offline brief (download and open in a browser)](docs/brief.html)

<details>
<summary>Run the prototype and check the code</summary>

Use Node.js 24 and pnpm 11.16.0. The Next.js app requires no API keys or environment variables. From the repository root, run

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:4311>. To verify the app, stop the development server and run the following from `web/`. The build writes the static site to `web/out/`.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

[Web guide](web/README.md) · [Architecture](docs/architecture.md) · [Project profile](docs/project-profile.md) · [Contribution rules](AGENTS.md)

### Design references

The fictional tasks draw on O*NET descriptions of [stock and order work](https://www.onetonline.org/link/summary/53-7065.00) and [cashier duties](https://www.onetonline.org/link/summary/41-2011.00). Coin exercises use [Taiwan’s circulating denominations](https://museum.cbc.gov.tw/web/en-us/circulation/currency). The prompts and opportunities to correct mistakes follow [W3C guidance on cognitive accessibility](https://www.w3.org/TR/coga-usable/). Store and product illustrations are original SVGs. Interface icons use [Lucide](https://lucide.dev/license).
</details>
