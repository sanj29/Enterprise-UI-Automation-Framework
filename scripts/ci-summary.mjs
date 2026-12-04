import fs from 'node:fs';

const reportPath = 'test-results/results.json';
const project = process.env.PLAYWRIGHT_PROJECT ?? 'unknown';
const summaryPath = process.env.GITHUB_STEP_SUMMARY;

if (!fs.existsSync(reportPath)) {
  const message = `## Playwright test summary — ${project}\n\nJSON report was not generated. Check the test execution step for setup errors.\n`;
  if (summaryPath) fs.appendFileSync(summaryPath, message);
  console.warn(message);
  process.exit(0);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const testCases = [];

function visitSuite(suite, parentTitles = []) {
  const titles = suite.title ? [...parentTitles, suite.title] : parentTitles;
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      const results = test.results ?? [];
      const finalResult = results.at(-1) ?? {};
      const earlierFailures = results.slice(0, -1).some((result) =>
        ['failed', 'timedOut', 'interrupted'].includes(result.status)
      );
      testCases.push({
        title: [...titles, spec.title].filter(Boolean).join(' › '),
        file: spec.file ?? suite.file ?? '',
        status: finalResult.status ?? (test.expectedStatus === 'skipped' ? 'skipped' : 'unknown'),
        flaky: finalResult.status === 'passed' && earlierFailures,
        duration: finalResult.duration ?? 0,
        error: finalResult.errors?.[0]?.message ?? finalResult.error?.message ?? '',
      });
    }
  }
  for (const child of suite.suites ?? []) visitSuite(child, titles);
}

for (const suite of report.suites ?? []) visitSuite(suite);

const passed = testCases.filter((test) => test.status === 'passed').length;
const skipped = testCases.filter((test) => test.status === 'skipped').length;
const failed = testCases.filter((test) =>
  ['failed', 'timedOut', 'interrupted'].includes(test.status)
).length;
const flaky = testCases.filter((test) => test.flaky).length;
const total = testCases.length;
const considered = total - skipped;
const passRate = considered ? ((passed / considered) * 100).toFixed(1) : '0.0';
const durationSeconds = (testCases.reduce((sum, test) => sum + test.duration, 0) / 1000).toFixed(1);
const runUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
  ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
  : '';

const lines = [
  `## Playwright test summary — ${project}`,
  '',
  '| Metric | Count |',
  '|---|---:|',
  `| Total | ${total} |`,
  `| Passed | ${passed} |`,
  `| Failed | ${failed} |`,
  `| Skipped | ${skipped} |`,
  `| Flaky (passed after retry) | ${flaky} |`,
  `| Pass rate (excluding skipped) | ${passRate}% |`,
  `| Test duration (sum of final attempts) | ${durationSeconds}s |`,
  '',
];

const failures = testCases.filter((test) =>
  ['failed', 'timedOut', 'interrupted'].includes(test.status)
);

if (failures.length) {
  lines.push('### Failed test cases', '', '| Test | File | Failure |', '|---|---|---|');
  for (const test of failures) {
    const clean = (value) => String(value).replace(/\\s+/g, ' ').replace(/\\|/g, '\\|').slice(0, 240);
    lines.push(`| ${clean(test.title)} | ${clean(test.file)} | ${clean(test.error || test.status)} |`);
  }
  lines.push('');
} else {
  lines.push('No failed test cases.', '');
}

if (runUrl) lines.push(`[Open workflow run and download HTML report / traces](${runUrl})`, '');
const markdown = lines.join('\\n');

if (summaryPath) fs.appendFileSync(summaryPath, markdown);
console.log(markdown);
