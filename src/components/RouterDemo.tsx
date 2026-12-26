import { useState } from "react";

export function RouterDemo() {
  const [failed, setFailed] = useState(false);
  return <section className="route-demo" aria-label="Interactive routing example">
    <div className="rd-head"><strong>mast-llm-router</strong><span>Local simulation</span></div>
    <ol aria-live="polite" aria-atomic="true">
      <li>Request</li>
      <li className={failed ? "rd-error" : ""}>{failed ? "Primary · 429" : "Primary · OK"}</li>
      {failed && <li>Backup · OK</li>}
      <li>Response</li>
    </ol>
    <p>{failed ? "The primary provider hit its rate limit. The router puts it on cooldown and sends the request to a backup." : "The primary provider answered. What happens if it hits its rate limit?"}</p>
    <div className="rd-actions"><button type="button" onClick={() => setFailed(v => !v)}>{failed ? "Reset demo" : "Trigger a rate limit"}</button>
    <a href="https://github.com/m4stanuj/mast-llm-router">View router code ↗</a></div>
  </section>;
}
