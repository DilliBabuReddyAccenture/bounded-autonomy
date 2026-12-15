# 🔍 Code Review Report

## Summary

| Metric | Value |
|--------|-------|
| **Overall Score** | 78/100 |
| **Files Reviewed** | 2 |
| **Critical Issues** | 0 |
| **High Priority Tests** | 2 |
| **Refactoring Opportunities** | 2 |

## 🎯 Top Recommendations

1. ⚠️ **testing**: Add tests for the QueryCombination-level filter: a combination-level filter applied to combined results, and a filter passed via searchOptions for a combination without its own filter (which the spread order now drops). These are the two high-priority untested paths introduced by the PR.
   - Files: src/MiniSearch.ts, src/MiniSearch.test.js

2. 📝 **bug-risk**: Clarify and fix filter semantics in executeQuerySpec: the outer searchOptions.filter is cleared by the spread, and the same predicate is passed into every subquery as well as applied to combined results, so it can run multiple times per document and filter before combineWith. Strip the filter for subqueries and apply it once on combined results, and document the intended behavior.
   - Files: src/MiniSearch.ts

3. 📝 **bug-risk**: In makeResult, stored fields are assigned after computed fields, so a stored field named id, score, terms, queryTerms or match can overwrite library values. Assign stored fields first, then reserved fields, or reject collisions.
   - Files: src/MiniSearch.ts

4. 📝 **testing**: Add a direct test for makeResult output (quality-weighted score, terms, queryTerms, match, stored fields) and an edge-case test where a combination filter rejects all results, expecting an empty array. Also add a test for combineWith 'AND' with a combination-level filter.
   - Files: src/MiniSearch.ts, src/MiniSearch.test.js

5. 📝 **maintainability**: Extract the combination-level filter loop into a small applyFilter helper so executeQuerySpec focuses on dispatch and the filtering step can be unit-tested.
   - Files: src/MiniSearch.ts

## 📁 File Details

### 📄 `src/MiniSearch.ts`

**Quality Score:** 70/100 | **Coverage:** ~50%

#### Issues (5)
  - Line 0: `medium` In executeQuerySpec, the spread { ...searchOptions, filter: undefined, ...query, queries: undefined } clears the outer searchOptions.filter for QueryCombinations that do not define their own filter, so that filter is not applied in the combined-level pass. Note: search() also applies the top-level filter afterwards, so the effect depends on the intended contract.
  - Line 0: `medium` The options object carrying the combination-level filter is passed to every executeQuery(subquery, options) call, so the same predicate can run per subquery and again on the combined results. Filter side effects (counting, logging, rate limiting) would see documents multiple times, and subquery-level filtering happens before combineWith is applied.
  - Line 0: `low` The combined-level filter loop calls makeResult for every combined document, rebuilding result objects (Object.keys and Object.assign of stored fields) that are discarded when the filter rejects them.

  *...and 2 more*

#### Test Gaps (5)
  - `executeQuerySpec() - QueryCombination branch, combination-level options.filter applied after combineResults` (high priority)
  - `executeQuerySpec() - options.filter reset to undefined for a combination without its own filter` (high priority)

  *...and 3 more*

#### Refactoring Opportunities (2)
  - **extract-function**: Move the inline filter loop that deletes non-matching entries from the combined Map into a small named helper so executeQuerySpec focuses on query dispatch. In-place delete during Map iteration is valid JavaScript, so behavior is preserved.
  - **simplify**: If the non-combination path also needs filtering, apply the filter once after query-type dispatch instead of only in the combination branch. Verify against the full file first; do not push the filter down into subqueries, since per-subquery score and match differ.


---

### 📄 `src/MiniSearch.test.js`

**Quality Score:** 95/100 | **Coverage:** ~35%

#### Issues (0)
  None found


#### Test Gaps (4)
  - `QueryCombination-level filter applied after sub-query results are combined` (medium priority)
  - `combineWith: 'AND' combined with a combination-level filter` (medium priority)

  *...and 2 more*

#### Refactoring Opportunities (0)
  None found


---

*Generated at 2026-12-15T00:00:00.000Z • Duration: 0ms*
