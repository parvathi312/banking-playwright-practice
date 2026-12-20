# Banking Playwright Practice Project

A **fictional**, local-only bank transfer demo for learning Git, GitHub, Playwright, Pull Requests and GitHub Actions. No real money, customer data or external bank services are involved.

## Setup
1. Install Node.js (22 recommended) and Git.
2. In this folder run `npm install` (creates `package-lock.json`).
3. Run `npx playwright install chromium`.
4. Run `npx playwright test --project=chromium`.
5. View results with `npx playwright show-report`.
6. To see the demo manually: `node server.js` and open http://127.0.0.1:4173 . Stop with Ctrl+C.

## Practice Git workflow
```bash
git init
git add .
git commit -m "Initial banking automation project"
git branch -M main
git switch -c feature/fund-transfer-tests
# edit a test or add another test
git add .
git commit -m "Add fund transfer edge case"
```
Create an **empty** GitHub repository named `banking-playwright-practice` (do not initialize with a README), then run:
```bash
git remote add origin https://github.com/YOUR-USERNAME/banking-playwright-practice.git
git push -u origin main
git push -u origin feature/fund-transfer-tests
```
Open GitHub > Pull requests > New pull request. Choose base `main`, compare `feature/fund-transfer-tests`. Review checks in the Actions tab. Merge when approved and green.

**Note:** Commit a generated `package-lock.json` before using CI: `npm install && git add package-lock.json && git commit -m "Lock dependencies"`. The CI workflow uses `npm ci` for reproducible installs.

## Test cases
- Successful transfer reduces balance and adds history
- Insufficient funds blocks transfer
- Beneficiary required
- Positive amount required

## Suggested next exercise
Add a test verifying a transfer of $0.01 updates the balance to $999.99.

## References
- https://playwright.dev/docs/intro
- https://docs.github.com/actions/reference/workflow-syntax-for-github-actions
