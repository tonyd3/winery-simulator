# Estate accounts

The Journal separates seasonal cash results from release margins. Neither changes prices, sales, inventory, or the cash cost of an action.

## Seasonal cash results

Every payment and receipt contributes to a saved three-week season total, independently of the 80-row transaction ledger. The latest 40 seasons remain visible; cumulative totals continue beyond that window.

- Income includes shop sales, wholesale wine, club shipments, paid orders, grapes, and hospitality.
- Operating payments include vine care and removal, harvesting, fermentation, maturation service, supplies, tasting, marketing, judging, and upkeep.
- Investments include land, plot and district expansions, vines, cellar space, tanks, buildings, studies, and breeding trials.
- Cash operating surplus is income minus operating payments. Net cash subtracts investments from operating surplus and adds net financing.
- Starting capital is excluded. The first tracked season may be partial and the current season is to date.

These are cash results, not accrual profit: ordered supplies count when paid, unsold inventory is not income, and no depreciation or unpaid bill is invented. Bankruptcy records the final cash payment; its remaining unpaid amount stays in the closure record.

## Banking

In **Journal → Bank**, review a loan before confirming. Its weekly payment is included in upkeep. Early settlement costs only the unpaid principal. One loan can be outstanding at a time.

| Loan | Amount | Weeks | Weekly principal | Weekly interest | Eligibility |
| --- | --- | --- | --- | --- | --- |
| Harvest | $6,000 | 24 | $250 | $25 | Any estate |
| Equipment | $1,200 | 12 | $100 | $8 | An empty bay for a 150 L tank |
| Estate mortgage | $24,000 | 48 | $500 | $65 | Four owned home plots |

Equipment proceeds go straight to the supplier. The accounts show both the financing receipt and the tank investment. The silent partner contributes $12,000 for 10% of weekly shop sales until bought out for $18,000.

Net financing includes loan proceeds and repayments of principal, partner contributions, distributions and buyouts. Interest is an operating expense. If cash runs out, the final payment covers upkeep and interest before principal. Older saves begin without an active loan or partner.

See [banking terms](../src/banking.ts) and [banking tests](../tests/banking.test.ts).

## Release margins

New grape lots carry the actual harvest-crew cost. Fermentation adds its cost including specialty equipment rental, maturation adds the selected barrel-service charge, and paid reserve tasting adds the tasting fee. These costs follow the liquid through partial blending and bottling. Integer-cent allocations conserve the total, including leftovers. Each bottled release also receives its share of actual bottling-kit inventory cost. The starting 600 kits are free; purchased kits are valued at their paid cost and mixed inventory uses its average cost.

Sales record their actual shelf or wholesale proceeds. The cost of bottles sold is allocated from the release's production cost; the rest remains inventory cost. Marketing and judging fees are charged in full to the release. Margin is recorded sales less sold production cost and those promotion fees.

Release margins exclude vine care, estate upkeep, research, land, and equipment. Seasonal cash results reveal whether those wider expenses are covered. A release with stock remaining shows only realized margin, not projected proceeds. Its margin can be negative before sales cover promotion.

When sold-out history is compacted, financial totals remain with the wine line. This preserves results without reintroducing the 1,000-release bottling dead end.

The same realized margin appears as **Total profit** in Wine shop → Wine history and Cellar → Wine lines. Line totals include all releases, including compacted history. Each line also shows its best recorded bottle score. Open a release for recorded revenue, the production cost of sold bottles, marketing and judging fees, unsold inventory cost, average sale price, and profit per sold bottle. Both per-bottle figures use the count of sales with financial records, including retail and wholesale. Releases without sales show no per-bottle average; incomplete costs or sales leave total profit unrecorded. Percentage sold uses original production, and release age is measured in game weeks since bottling; neither is inferred for releases without original production records.

## Older saves

No financial history is inferred from a truncated ledger. Cash tracking starts with the next receipt or payment. Existing liquid and kit costs without records remain unrecorded, and releases containing those costs do not show a fabricated margin. Sales and promotion from this update onward are recorded. Consuming all unknown kit inventory lets later purchased inventory establish a known cost basis.

Save version six remains unchanged; all new fields are additive and legacy defaults are explicit.

Implementation: [finance.ts](../src/finance.ts), [FinanceReport.tsx](../src/FinanceReport.tsx), [winemaking.ts](../src/winemaking.ts), and [finance tests](../tests/finance.test.ts).

Partial grape processing allocates harvest cost by kilograms used, retaining the remainder with the fresh grapes. Each batch then adds only its own tank and technique charges. Purchased research slots are investments. Large readable exports automatically use compact JSON when needed to stay within the save limit; migration checks the normalized size before autosave can replace an existing save.
