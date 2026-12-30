import {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
  TestStep,
} from '@playwright/test/reporter';
import fs from 'node:fs';
import path from 'node:path';

type StepRecord = {
  title: string;
  duration: number;
  status: 'passed' | 'failed';
  error?: string;
};

type AttachmentRecord = {
  name: string;
  href: string;
  contentType: string;
};

type TestRecord = {
  title: string;
  file: string;
  line: number;
  duration: number;
  status: string;
  steps: StepRecord[];
  attachments: AttachmentRecord[];
  error?: string;
  stack?: string;
};

class CustomReporter implements Reporter {
  private readonly tests: TestRecord[] = [];
  private readonly steps = new Map<string, StepRecord[]>();
  private startedAt = new Date();
  private totalTests = 0;
  private outputFile = path.resolve('custom-report', 'index.html');

  onBegin(_config: FullConfig, suite: Suite): void {
    this.startedAt = new Date();
    this.totalTests = suite.allTests().length;
  }

  onTestBegin(test: TestCase): void {
    this.steps.set(test.id, []);
  }

  onStepEnd(test: TestCase, _result: TestResult, step: TestStep): void {
    if (step.category !== 'test.step') return;

    this.steps.get(test.id)?.push({
      title: step.title,
      duration: step.duration,
      status: step.error ? 'failed' : 'passed',
      error: step.error?.message,
    });
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const attachments = result.attachments.flatMap((attachment) => {
      if (!attachment.path) return [];
      const relativePath = path.relative(
        path.dirname(this.outputFile),
        path.resolve(attachment.path),
      ).split(path.sep).join('/');

      return [{
        name: attachment.name,
        href: encodeURI(relativePath),
        contentType: attachment.contentType,
      }];
    });

    this.tests.push({
      title: test.title,
      file: path.relative(process.cwd(), test.location.file),
      line: test.location.line,
      duration: result.duration,
      status: result.status,
      steps: this.steps.get(test.id) ?? [],
      attachments,
      error: result.error?.message,
      stack: result.error?.stack,
    });
    this.steps.delete(test.id);
  }

  async onEnd(_result: FullResult): Promise<void> {
    const endedAt = new Date();
    const passed = this.tests.filter((test) => test.status === 'passed').length;
    const failed = this.tests.filter((test) => ['failed', 'timedOut', 'interrupted'].includes(test.status)).length;
    const skipped = this.tests.filter((test) => test.status === 'skipped').length;

    fs.mkdirSync(path.dirname(this.outputFile), { recursive: true });
    fs.writeFileSync(this.outputFile, this.renderReport({
      passed,
      failed,
      skipped,
      endedAt,
    }), 'utf8');
    console.log(`Custom report generated: ${this.outputFile}`);
  }

  private escape(value: string): string {
    return value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character] as string);
  }

  private renderReport(summary: {
    passed: number;
    failed: number;
    skipped: number;
    endedAt: Date;
  }): string {
    const testRows = this.tests.map((test) => {
      const steps = test.steps.length
        ? `<ol class="steps">${test.steps.map((step) => `
            <li class="${step.status}">
              <span class="step-status">${step.status === 'passed' ? 'PASS' : 'FAIL'}</span>
              <span>${this.escape(step.title)}</span>
              <span class="duration">${step.duration} ms</span>
              ${step.error ? `<pre>${this.escape(step.error)}</pre>` : ''}
            </li>`).join('')}
          </ol>`
        : '<p class="muted">No test.step calls recorded.</p>';
      const attachments = test.attachments.length
        ? `<div class="attachments">${test.attachments.map((attachment) => {
            const isImage = attachment.contentType.startsWith('image/');
            const label = this.escape(attachment.name || attachment.contentType);
            return `<a href="${this.escape(attachment.href)}" target="_blank" rel="noreferrer">${isImage ? `<img src="${this.escape(attachment.href)}" alt="${label}">` : label}</a>`;
          }).join('')}</div>`
        : '';
      const error = test.error
        ? `<details class="error"><summary>${this.escape(test.error)}</summary><pre>${this.escape(test.stack ?? test.error)}</pre></details>`
        : '';

      return `<article class="test">
        <div class="test-heading">
          <div><span class="badge ${this.escape(test.status)}">${this.escape(test.status)}</span>
          <strong>${this.escape(test.title)}</strong></div>
          <span class="duration">${test.duration} ms</span>
        </div>
        <p class="muted">${this.escape(test.file)}:${test.line}</p>
        ${steps}${attachments}${error}
      </article>`;
    }).join('\n');

    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Playwright Custom Report</title>
  <style>
    :root{font-family:Segoe UI,Arial,sans-serif;color:#172033;background:#f3f6fb}
    body{max-width:1080px;margin:0 auto;padding:32px 20px}
    header{background:#15243a;color:white;padding:28px;border-radius:14px}
    h1{margin:0 0 8px}.muted{color:#718096;font-size:13px}
    header .muted{color:#c6d1df}
    .summary{display:flex;gap:12px;flex-wrap:wrap;margin:20px 0}
    .stat,.test{background:white;border:1px solid #e3e9f2;border-radius:10px;padding:16px}
    .stat{min-width:120px}.stat b{display:block;font-size:24px}.passed{color:#13804b}
    .failed,.timedOut,.interrupted{color:#c0392b}.skipped{color:#667085}
    .test{margin:12px 0}.test-heading{display:flex;justify-content:space-between;gap:16px;align-items:center}
    .badge{font-size:11px;text-transform:uppercase;font-weight:700;margin-right:8px}
    .steps{list-style:none;padding:0;margin:16px 0}.steps li{display:flex;gap:12px;padding:10px 0;border-top:1px solid #edf0f5;align-items:baseline}
    .steps li.failed{display:block}.step-status{font-size:11px;font-weight:700;min-width:42px}
    .duration{color:#718096;font-size:12px;white-space:nowrap;margin-left:auto}
    pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f7f8fa;padding:12px;border-radius:6px}
    .attachments{display:flex;gap:10px;flex-wrap:wrap}.attachments img{max-width:180px;max-height:120px;object-fit:cover;border-radius:6px}
    .attachments a{color:#315f9e}.error{color:#a52a2a}
    @media(max-width:600px){body{padding:16px 10px}.test-heading{align-items:flex-start}}
  </style>
</head>
<body>
  <header><h1>Playwright Custom Report</h1>
    <div class="muted">Started ${this.escape(this.startedAt.toLocaleString())} · Finished ${this.escape(summary.endedAt.toLocaleString())}</div>
  </header>
  <section class="summary" aria-label="Test summary">
    <div class="stat"><b>${this.totalTests}</b>Total tests</div>
    <div class="stat passed"><b>${summary.passed}</b>Passed</div>
    <div class="stat failed"><b>${summary.failed}</b>Failed</div>
    <div class="stat skipped"><b>${summary.skipped}</b>Skipped</div>
  </section>
  ${testRows || '<p>No tests were reported.</p>'}
</body>
</html>`;
  }
}

export default CustomReporter;
