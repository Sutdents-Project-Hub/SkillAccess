# SkillAccess | NFTE Competition Research and Demo

SkillAccess completed registration for the 2026–2027 NFTE World Series of Innovation (WSI) Impact League. The available records include no advancement decisions, judging results, or pilot results from participants. The season rules below were checked on December 13, 2026.

The two-page brief covers the need and proposed approach on page 1 and the pilot plan, estimated costs, and student self-check on page 2. [Print the PDF](brief.pdf) · [Download the HTML file for offline reading](brief.html)

## Challenge and Use Case

SkillAccess entered the Fifth Third Bank Skills for Success Challenge, which aligns with Sustainable Development Goal 4, Quality Education. The challenge asks teams to teach young people concrete industry skills and consider hands-on practice, transportation, internet access, community locations, and learning outcomes. The project applies the employment and vocational skills focus of UN Target 4.4. The official challenge designates SDG 4 as a whole. [Official challenge](https://innovation.nfte.com/impact-challenges/fifth-third-skills-for-success-challenge/) · [UN Goal 4 and Target 4.4](https://sdgs.un.org/goals/goal4)

**Design scenario.** A young person is about to start their first retail internship. Spoken directions may come too fast, they may lack a place to practice, or they may hesitate to ask someone to repeat instructions. They can check their work step by step on screen and then use a different order to practice at a table. They decide which results to show a trainer and how they would like to receive instructions.

The project prioritizes young people ages 15–24 in Taiwan who are preparing for their first retail experience and prefer step-by-step prompts, including those who need cognitive or learning support. Participation requires no diagnosis. Students are the intended users. Teachers or peers can help prepare materials, and schools or career centers could provide support. No partners have committed.

## How Beginners Can Catch Errors Before Handing Over an Order

The Syin-Lu Social Welfare Foundation described a new stocker who tried to handle several kinds of dairy products at once. Repeatedly stacking them slowed the work. A job coach watched and demonstrated how to handle one product at a time. This is a single case from Taiwan, with no test of SkillAccess or evidence about how often beginners pick the wrong items. It illustrates how counts and speed alone can miss actions that need to be taught separately. [Syin-Lu retail employment case](https://www.syinlu.org.tw/story/magazine_articles_detail/291)

| Step | What the learner can see or do | Evidence and limits |
|---|---|---|
| Spot the error on screen | In Pick an order scenario 1, add two oat milks and one lemon soda. The total matches. Checking each line reveals the missing strawberry jam and the soda that was never on the order. | The check evaluates inputs. It cannot show how the learner recognizes physical products. |
| Try a different order | After the learner corrects the order, if scenario 1 is their only completed scenario for this task, the app prioritizes scenario 12 for practice with those errors. Jam and soda appear again, but this order calls for three jars of jam and seven jars of honey. The learner can still finish after opening a hint. | A first-check pass without an opened hint is an activity record. Help from someone else remains possible. Older records lack this evidence. |
| Switch to a paper order | Choose scenario 3 and fold the answer out of sight. The learner picks three items from empty packages. A trainer can see which items they pick up and put back. | Paper practice adds no online result. Teachers can use real packaging to observe whether learners can read the labels. |
| Talk to the trainer | The learner decides whether to share a result, how they completed a challenge, their next step, or a workplace support preference. | There are no rankings, credentials, or automatic transmissions. |

**Reproducible boundary check.** Across all 60 starting scenarios (five tasks with 12 each), treating the current scenario as the only completed one returned a different scenario number. Once a learner has completed all scenarios for the task, the next one is for review and has already been practiced. To check whether the skill transfers, reserve at least one unfamiliar order using physical products and log teacher prompts separately from the learner's own corrections. Write a fresh order for anyone who has seen the entire bank. [Scenario selection and checking logic](../web/lib/practice.ts)

## What the Pilot Would Test

### Why change the items in the order?

PX Mart's 2024 Sustainability Report describes store teams picking and dispatching orders for its one-hour delivery service. If an employee packs items from the previous order, the total can still match while the customer misses an item and a colleague has to unpack the bag and check it again. **Limited practice with changing orders before a first internship** is a possible cause that still needs testing. If beginners already practice with different orders often, investigate whether packaging recognition or finding the right shelf poses the difficulty. The current version teaches neither skill. [PX Mart 2024 Sustainability Report, PDF page 18](https://www.pxmart.com.tw/Api/Images/uploads/2024_ESG_f1c8184348.pdf#page=18)

Gil et al. taught three young people to shop from a list in a supermarket. One participant reached the phase with changed lists. At baseline, that participant completed an average of 84.6% of steps independently when the list was reordered and 69.9% when the products changed. The sample was very small, and grocery shopping differs from picking orders as an employee. The study informs the choice to test reordering and product substitutions separately. Its outcomes do not establish what SkillAccess can achieve. [Gil et al. (2019), pp. 650–652](https://pmc.ncbi.nlm.nih.gov/articles/PMC6743521/)

**An incorrect order with the right total.** Read Pick an order scenarios 1 and 3 using `scenarioFor` and `worksheetAnswer`. Both require three items. Scenario 1 calls for two oat milks and one strawberry jam. Scenario 3 calls for two honeys and one oat milk, with no lemon soda. Both correct baskets pass a total-count check, and a basket copied from the previous order passes that check too. Compare each line to catch the error. In Arrange a shelf, scenarios 1 and 2 use different dates but have the same correct order. Scenario 3 changes the order. Preserving compatibility with old records means some comparisons are less informative, so choose a pair that tests the intended skill. [Scenario and worksheet logic](../web/lib/practice.ts)

**Pilot design.** Divide 24 participants into two groups. Demonstrate with scenario 2. One group completes scenario 1 and then 3, while the other completes them in reverse. Empty the baskets after each round and keep the answers hidden until both rounds are over. Record four outcomes (both correct, only the first correct, only the second correct, or neither correct) and list incomplete attempts separately. If first-correct/second-incorrect results cluster around picking items with a required quantity of zero, revise the prompt about whether to pick an item before running the next test. The threshold below guides whether to run another pilot. It does not establish effectiveness.

## How Judges Read the Proposal

Judges score seven criteria on a 1–5 scale. One question in Section III provides most of the evidence for creativity, differentiation, and feasibility, together worth **50%**. Judges also consider the entry's name and its alignment with the challenge across sections. [Official Impact League rubric](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Judges_Rubric_2026_ENG.pdf) · [Competitor guide, pp. 7–10](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Competitor_Guide_ENG_2026.pdf#page=7) · [Offline entry form](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Entry_Form_2026_ENG.pdf)

| Criterion | Where and what judges look for | Evidence to demonstrate | What still needs work |
|---|---|---|---|
| Creative concept (25%) | Early in III, a distinctive solution that fits the problem | The learner packs an order, gets itemized feedback, tries a different order at a table, and then chooses which results and support preferences to share. | Walk through one specific mistake to show the learning process. Explain why the learner moves from screen practice to physical items. |
| Empathy and definition (20%) | II, who faces the problem, its cause, and its consequences | Break down “lack of experience” into understanding instructions, following steps, spotting differences, and expressing support needs. | Students, teachers, and store managers have yet to be interviewed. Which prompts help and which add difficulty remains unknown. |
| Marketing and competitive advantage (15%) | The name in I and the end of III, recognizability and alternatives | “Skill” refers to an observable task. “Access” refers to a learning experience the learner can adjust. Use a work card and a worksheet for a different scenario to explain the approach. | Observe whether feedback that appears after a check reduces reliance on a trainer. |
| Innovation and feasibility (10%) | III, how the team would run the project and get resources | Five tasks have 12 scenarios each and share the same scenario and answer rules across formats. Learners can practice offline with classroom items or paper and a pen. | Worksheets must be prepared in advance. Screen readers, trimming, and physical printing remain untested. Paper practice has no automatic checking. |
| Challenge and SDG alignment (10%) | I and III, whether the approach teaches industry skills | Explain how a learner picks items from an order, corrects quantities, sorts by expiration date, or makes change. | These exercises cover only part of retail work. They provide no basis for claims about hiring, retention, or productivity. |
| Implementation and sustainability (10%) | IV, who would provide resources and keep the project going | A school or education system could provide existing computers and printers. A career center could check the scenarios each semester. | Maintenance staff, material costs, and a venue remain unconfirmed. If a school cannot take it on, start by sharing one set of materials on a small scale. |
| Reflection and impact (10%) | V, what the student actually learned and what they want to explore next | Students can compare their own actions across screen and paper and check whether the fold line and prompts are clear. | Students should answer from their own experience. Ask whether they can spot a missing item in a new order. Completion counts alone say nothing about skill gains. |

## Evidence That Informs the Design

| Source | What it supports | Limits |
|---|---|---|
| [Taiwan Ministry of Labor, 2024 Youth Employment Survey](https://www.mol.gov.tw/1607/1632/1640/79694/post) | Surveyed employed young people ages 15–29 in Taiwan in October–November 2024, with 4,091 valid responses. Among nonstudent youth workers, 46.4% reported difficulties looking for their first job. Of those who reported difficulties, 46% cited insufficient experience. | The two percentages use different denominators. The survey does not cover all students or unemployed young people and did not ask about this tool. |
| [Taiwan Ministry of Labor, 2024 Labor Survey of People with Disabilities](https://www.mol.gov.tw/1607/1632/1640/77810/post) | The survey had 14,173 valid responses. In May 2024, 14.9% of employed people with disabilities worked in wholesale or retail. This supports using the sector as a starting point for the practice materials. | The industry figure includes wholesale and multiple age groups. It does not estimate the share of retail store openings for young people with disabilities. |
| [O*NET Stockers and Order Fillers](https://www.onetonline.org/link/summary/53-7065.00) and [Cashiers](https://www.onetonline.org/link/summary/41-2011.00) | Occupational activities include reading orders, filling orders, counting stock, and making change. A learner's items can be checked against the order line by line. | The descriptions cover U.S. occupations. They do not verify procedures at particular Taiwanese stores. Sorting by expiration date and the till inventory are instructional setups. |
| [W3C guidance on cognitive and learning accessibility](https://www.w3.org/TR/coga-usable/) | Use clear language, step-by-step instructions, and opportunities to correct mistakes. Offer larger text, high contrast, and read-aloud where the device supports it. | Guidance and automated scans cannot replace accessibility testing with participants or a formal conformance evaluation. |

## Existing Options

- National Taichung University of Science and Technology's smart logistics facility can compare form-based picking with electronic pick-to-light guidance and gives learners access to equipment. If a facility is unavailable, SkillAccess can teach order reading and item counting with a screen exercise and a fresh paper order. Equipment practice still requires the actual equipment. [Smart logistics facility, p. 8](https://bm.nutc.edu.tw/var/file/84/1084/img/2399/177647046.pdf#page=8)
- NRF Foundation RISE Up offers structured retail training and a credential pathway. SkillAccess focuses on small, repeatable tasks before formal training. The work card describes practice completed in the app. [NRF Foundation RISE Up](https://nrffoundation.org/rise-up/credentials/retail-industry-fundamentals)
- On-the-job trainers can cover interpersonal situations and exceptions, with a venue and staff available. Learners can start by practicing steps they can reproduce with physical items. If an internship is already available, store staff should explain the actual procedures.
- Conventional worksheets work offline. Screen feedback points to the items learners need to recheck immediately, and a new paper order lets them repeat the process with objects at a table. Offline work does not appear in the portfolio.
- Wobble Academy placed first in the prior season's Comerica challenge. The video index offers examples of how teams show learners taking action. NFTE did not publish criterion-level scores that could be used to estimate this project's chances of winning. [NFTE 2025–26 results](https://innovation.nfte.com/nfte-announces-2025-2026-world-series-of-innovation-impact-league-winners/) · [Video index](https://innovation.nfte.com/results/)

## Demo and Checks

1. In a browser with no SkillAccess data, open **Pick an order**, scenario 1. The order calls for two oat milks, one strawberry jam, and zero lemon sodas. Select **Start the task** and pack two oat milks and a lemon soda. Select **Check my work**, correct the order, and check again. Record the recommendation on the completion screen. To demonstrate an independent challenge, select **Start an independent challenge** and try scenario 12. To show a paper order with the same total, stay on the scenario 1 completion screen for the next step.
2. Select **Try another scenario on paper**. With scenario 1 as the only completed Pick an order scenario, the worksheet opens at scenario 2. Use **Scenario number** to select 3 and compare it with scenario 1. Both call for three items, with different correct contents. Fold back the answer, submit the original basket from scenario 1 once, and then correct each line. Paper practice adds no online record.
3. Select **Back to completed practice**, then **View my work**. Select the practice record and enter “Let me finish reading the order first” under **Write your own sentence (optional)**. Select **Include this sentence on my work card**, then edit the sentence. Verify that the edited version needs fresh permission to appear in the preview or printout. Leave the portfolio to clear the custom text.
4. To show more than one valid answer, open **Make change**, scenario 1. The customer pays NT$50 and the price is NT$27, so the change is NT$23. One NT$20 coin plus three NT$1 coins works, as do two NT$10 coins plus three NT$1 coins. Both are within the available coin inventory. In **Learning settings**, check **Larger text**, **High contrast**, and **Shorter instructions**. Use the language switch to check Traditional Chinese and return to English.
5. Refresh in the same browser and check that saved online drafts remain. If the device blocks storage, practice is available in the current page. Clear test data before sharing and keep those records out of any account of real learner use.

The scenarios, till inventory, products, and orders are original practice data. For each task, the app counts the distinct scenarios in current local records, up to 12. The first three preserve existing data, and nine generated scenarios vary the orders, expiration dates, inventory, or change amounts according to fixed rules. A finite bank leaves room for memorization. Repeating a scenario does not increase the count, and the count does not show hint use, ability, or the level of independence. [Calculation and scenario logic](../web/lib/practice.ts)

A prior Chromium check opened the first three scenarios for Pick an order and Arrange a shelf and compared their worksheet answers. Pick an order scenarios 1 and 3 both required three items, with different products and quantities. The software check covered the scenarios and feedback. A pilot still needs to establish whether young people preparing for their first internship can correct their own errors.

## Pilot and Ongoing Support

The proposed pilot calls for a career center to prepare 12 sets of reused empty packages for 24 participants in two groups. Print one copy each of scenarios 1 and 3 per person. At NT$1 per single-sided page, 24 × 2 × NT$1 = NT$48. Displaying the first order on a board and printing only the second would cost NT$24. Allow 30 minutes for preparation and 25 minutes of class time. The estimates exclude staff costs, additional accessible formats, and equipment. The team has obtained no quotes or commitments.

Allow 5 minutes to demonstrate scenario 2, 15 minutes for two rounds of order handoffs, and 5 minutes to reveal the answers. Use participants who finish both rounds as the denominator. Consider a second class only if at least 20 finish, 80% of those participants get every line on the second order right on the first check, and the team has reviewed results by group for effects of order sequence. Stop and make changes first if anyone cannot read the labels or is required to disclose a preference. At the end of the semester, a career teacher would compare the worksheets with the types of products used at internship sites. These are proposed pilot decision criteria, with no measured results.

## 2026–2027 Submission Rules (Season Reference)

The first round used an online written submission. The entry form had five sections, eight questions, and team information fields. [Submission platform](https://wsi.awardsplatform.com/) · [Official offline entry form](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Entry_Form_2026_ENG.pdf)

| Section | Questions |
|---|---|
| I | 1. Entry name. 2. Selected challenge. |
| II | 3. Who experiences the problem and what it is. 4. Its root cause and impact. |
| III | 5. How the solution works, how it addresses the challenge, and how it differs from existing approaches. |
| IV | 6. The type of organization suited to support it. 7. How the team would secure support and sustain the project. |
| V | 8. What the student actually learned and what they want to investigate next. |

Under that season's rules, first-round images were optional and unscored. The top 10 entries in each challenge submitted a one-minute pitch video. Judges in the next round reviewed the original proposal alongside the video. One proposed image uses three panels to show missing-item feedback, a new order at a table, and learner-controlled sharing, all with fictional data.

### Eligibility and Disclosure

- Impact League entrants had to be 13–24 years old, with one to four people per team and one entry per team per challenge. A parent or legal guardian had to read and agree to the terms on behalf of entrants under 18. Submissions had to be original and could not have been previously entered in WSI. Teams also had to confirm rights to materials and consent from people appearing on camera. [Participation agreement](https://innovation.nfte.com/participation-agreement/)
- Accepted response languages included English, Spanish, Simplified Chinese, Arabic, and Hindi. First-round judging used written responses. Judges could see team names and any optional images. Screenshots use practice data with no personal information. [Community implementation guide, pp. 6–9](https://innovation.nfte.com/wp-content/uploads/2026/09/WSI_Community_Implementation_Guide_ENG_2026.pdf#page=6)
- Page 3 of the competitor guide says one account can manage multiple entries, while the page 11 FAQ calls for a different email address for each entry. The guide gives two different instructions. The platform's actual behavior remains unverified, along with post-login word limits, attachment size and image requirements, and final-round video specifications.
- NFTE requires accurate disclosure of the tools used, their purpose, and the scope of their use. Submission content must meet student originality requirements. [NFTE AI Usage Guide, p. 11](https://innovation.nfte.com/wp-content/uploads/2025/07/NFTE-Artificial-Intelligence-AI-Usage-Guide-1.pdf#page=11)

## Handoff to Next Year's Students

The career center could keep a set of empty packages, blank worksheets, and answers. Each semester, budget 45 minutes for the school computing club to rebuild the static site on a school computer and check both languages and printing. Allow another 15 minutes for a teacher to verify the incorrect order with the matching total and the two valid ways to make change. The new team should be able to identify the extra soda in order 1, complete order 3 on paper, and print a work card that omits the challenge outcome when it has not been selected. If any check fails, hold the new version and use the last semester's verified worksheets.

For two classes of 24 that share 12 sets of empty packages in one semester, worksheets would cost NT$96 at NT$1 per page. Two 30-minute preparation sessions plus 60 minutes of maintenance add up to 120 minutes of staff and club time outside class. The career center could cover printing from its materials budget. If that funding is unavailable, display the first order to each group and print only the second order for each learner. The cost drops to NT$48 for the two classes. Record any changes in the prompts students receive when they view the first order together. The people, time commitments, and funding are all proposals.

## Student Self-Check

Fold back the answer on the worksheet for scenario 2. Swap one honey for one apple juice, keeping the total unchanged. Try spotting the error with screen feedback and then on paper. Which line did you need to read in each version to catch the discrepancy? If you have the paper worksheet, which steps would still benefit from a prompt on screen?

Write down what you first thought, what you observed, what you would keep or change, and what you would check next. Section V of the season's written submission asks about the student's own experience.
