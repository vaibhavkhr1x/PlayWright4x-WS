# Playwright learning examples

Notes and TypeScript examples covering the Playwright browser automation
concepts learned so far.

## Setup

Create a Node.js project, install Playwright Test, and install Chromium:

```powershell
npm init -y
npm install --save-dev @playwright/test
npx playwright install chromium
```

## Run tests

Run all tests:

```powershell
npx playwright test
```

Run a specific test in a visible browser:

```powershell
npx playwright test 'tests/05_new_script.spec.ts' --headed
```

Save the test example below as `tests/05_new_script.spec.ts` first. The file
selector uses forward slashes so Playwright matches it correctly. Test files
should use the `.spec.ts` or `.test.ts` naming pattern to be discovered by the
default test configuration. To list discovered tests:

```powershell
npx playwright test --list
```

If Playwright reports `No tests found`, check that the terminal is in this
project directory, that the file exists under `tests`, and that the filename
matches the configured test pattern.

## Concepts and examples

### Async operations and `await`

Browser operations return Promises because Playwright communicates with a
browser process. Use `await` to wait for each operation before using its
result; the containing function must be `async`.

```ts
import { chromium } from '@playwright/test';

async function run() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.vwo.com');
  console.log(`Title: ${await page.title()}`);

  await page.close();
  await context.close();
  await browser.close();
}

run();
```

### Browser, context, and page

- A **browser** is the launched Chromium process.
- A **browser context** is an isolated session, similar to a separate browser
  profile.
- A **page** is a tab in a context.

Create multiple contexts in one browser to model separate users. Their cookies
and session storage are isolated from each other:

```ts
const browser = await chromium.launch({ headless: false });

const adminContext = await browser.newContext();
const adminPage = await adminContext.newPage();
await adminPage.goto('https://www.vwo.com/login');

const viewerContext = await browser.newContext();
const viewerPage = await viewerContext.newPage();
await viewerPage.goto('https://www.vwo.com/login');

await browser.close();
```

### Headless and headed mode

Playwright runs headless by default. Set `headless: false` when calling
`chromium.launch()` to see the browser window. For tests, use the `--headed`
CLI option:

```powershell
npx playwright test --headed
```

### Test Runner fixtures and assertions

Use `test` and `expect` from `@playwright/test` for tests. The built-in `page`
fixture is ready to use; Playwright manages its browser lifecycle for the test.

```ts
import { test, expect } from '@playwright/test';

test('Playwright home page has the expected title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

Use assertions such as `expect(page).toHaveTitle(...)` to verify behavior.
For logging instead, await the title before passing it to `console.log`:

```ts
console.log(await page.title());
```

Here is a fixture-based test that visits VWO and logs its title:

```ts
import { test } from '@playwright/test';

test('visit VWO', async ({ page }) => {
  await page.goto('https://www.vwo.com');
  console.log(await page.title());
});
```

### Finding the installed browser executable

Playwright normally locates its managed browser automatically. To list
installed browsers:

```powershell
npx playwright install --list
```

On Windows, Playwright-managed browser binaries are usually under
`%LOCALAPPDATA%\ms-playwright`. For example, find the Chromium executable with:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\ms-playwright" -Recurse -Filter chrome.exe |
  Select-Object -ExpandProperty FullName
```

The examples above cover manual browser lifecycle management, typed
`Browser`/`BrowserContext`/`Page` variables, isolated contexts for multiple
users, the Test Runner's built-in `page` fixture, title assertions and logging,
headed mode, and locating the installed browser binary.
