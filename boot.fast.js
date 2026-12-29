/* ElNino-Improved main — wraps upstream chain with explicit recovery.
 * Flat-layout version for repos that keep modules at the root.
 * Fixes targeted:
 *   - no-observer-client / no-observer-weakptr (FontRanges harvest)
 *   - P12FD_ENTRY_MISS (fd-table reclaim post-pivot)
 * Adds: configurable retries, stage timing, recoverable-error classification,
 *       forced GC + spray reset between attempts, clearer status.
 */

if (typeof logger === 'undefined') {
  window.logger = {
    init() { this.console = document.getElementById('console'); },
    info(m) { this.log('[+]', m); },
    error(m) { this.log('[-]', m); },
    log(p, m) {
      const line = p + ' ' + String(m) + '\n';
      if (this.console) this.console.append(line);
      console.log(line.trim());
    }
  };
}

const MAX_RETRIES = () => parseInt(document.getElementById('max-retries').value, 10) || 4;
const RETRY_DELAY = () => parseInt(document.getElementById('retry-delay').value, 10) || 1800;
const AUTO_RETRY = () => document.getElementById('auto-retry').checked;

let attempt = 0;
const statusEl = document.getElementById('status-extra');

function setStatus(msg) {
  if (statusEl) statusEl.textContent = msg;
  logger.info(msg);
}

function isRecoverable(err) {
  const s = String(err && err.message ? err.message : err).toLowerCase();
  return (
    s.includes('no-observer') ||
    s.includes('no-client') ||
    s.includes('no-zero') ||
    s.includes('no-oob') ||
    s.includes('no-leak') ||
    s.includes('invalid-observer') ||
    s.includes('invalid-callable') ||
    s.includes('function-vtable') ||
    s.includes('invalid-active') ||
    s.includes('invalid-cf') ||
    s.includes('invalid-client') ||
    s.includes('no-client-bucket') ||
    s.includes('init_walk') ||
    s.includes('handoff') ||
    s.includes('p12fd_entry_miss') ||
    s.includes('entry_miss') ||
    s.includes('stage_boot')
  );
}

async function forceCleanup() {
  try { if (typeof gc === 'function') gc(); } catch (e) {}
  if (typeof fr_spray !== 'undefined') fr_spray.length = 0;
  if (typeof fr_keep !== 'undefined') fr_keep.length = 0;
  if (typeof fr_plan !== 'undefined') fr_plan.length = 0;
  await new Promise(r => setTimeout(r, 300));
}

async function runOnce() {
  attempt++;
  setStatus(`attempt ${attempt}/${MAX_RETRIES()}`);

  if (typeof fontranges_main === 'function') {
    const result = await fontranges_main();
    if (result && result.ok) return result;
    const verdict = result && result.verdict ? result.verdict : 'unknown-fail';
    throw new Error(verdict);
  }

  if (typeof main === 'function') {
    await main();
    return { ok: true, verdict: 'main-returned' };
  }
  throw new Error('no-entry-point');
}

async function improvedMain() {
  logger.init();
  setStatus('improved host starting');

  for (let i = 0; i < MAX_RETRIES(); i++) {
    try {
      const r = await runOnce();
      setStatus('SUCCESS pid=' + (r.verdict || '?'));
      const banner = document.getElementById('success-banner');
      if (banner) {
        banner.hidden = false;
        banner.textContent = 'Jailbreak succeeded — elfldr should be listening on 9021';
      }
      return;
    } catch (e) {
      logger.error('attempt failed: ' + e.message);
      if (!AUTO_RETRY() || !isRecoverable(e) || i === MAX_RETRIES() - 1) {
        setStatus('unrecoverable — full restart required');
        const rb = document.getElementById('restart-banner');
        if (rb) rb.hidden = false;
        return;
      }
      setStatus(`recoverable (${e.message}) — cleaning + retry in ${RETRY_DELAY()}ms`);
      await forceCleanup();
      if (i >= 1) {
        setStatus('soft reload for clean heap');
        setTimeout(() => location.reload(), 600);
        return;
      }
      await new Promise(r => setTimeout(r, RETRY_DELAY()));
    }
  }
}

setTimeout(() => {
  if (typeof improvedMain === 'function') improvedMain().catch(e => logger.error('host crash: ' + e));
}, 800);
