'use client';

import { Children, type ReactNode } from 'react';
import { useStep } from './Stage';

/**
 * "How it works". On a computer the section holds still while you scroll, and each third of the way shows the next step.
 * On a phone, and with reduced motion, the steps are a plain list. Styles: styles/agent.css.
 */
export function AgentStage({ steps, children }: { steps: { title: string; text: string }[]; children: ReactNode }) {
  const [at, marks] = useStep();

  return (
    <section className="agent-steps" data-tone="dark">
      <div className="step-marks" ref={marks} aria-hidden="true">{steps.map((s) => <i key={s.title} />)}</div>
      <div className="steps-pin">
        <div className="wrap">
          <div className="head"><p className="mono">Steps</p><h2>How it works</h2></div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} data-on={i === at || undefined}>
                <div className="step-text"><p className="mono">0{i + 1}</p><h3>{s.title}</h3><p>{s.text}</p></div>
                {/* A new key starts the example from the beginning each time its step comes up. */}
                <div className="step-shot" key={String(i === at)}>{Children.toArray(children)[i]}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
