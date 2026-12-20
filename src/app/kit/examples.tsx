"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { OtpInput } from "@/components/ui/otp-input";
import { Skeleton } from "@/components/ui/skeleton";
import { Toast } from "@/components/ui/toast";
import { formatNaira } from "@/lib/money";

const states = [
  "default",
  "hover",
  "focus",
  "active",
  "disabled",
  "loading",
] as const;
type DemoState = (typeof states)[number];
const variants = ["primary", "secondary", "ghost", "destructive"] as const;

function StateExamples({
  children,
}: {
  children: (state: DemoState) => ReactNode;
}) {
  return (
    <div className="kit-grid">
      {states.map((state) => (
        <div className="kit-example" data-preview={state} key={state}>
          <span className="kit-label">{state}</span>
          {children(state)}
        </div>
      ))}
    </div>
  );
}

export function KitExamples() {
  const [dialog, setDialog] = useState<"modal" | "sheet" | "loading" | null>(
    null,
  );
  const [notice, setNotice] = useState("");
  const [dismissed, setDismissed] = useState<DemoState[]>([]);
  const dismissNotice = useCallback(() => setNotice(""), []);
  const closeDialog = () => setDialog(null);

  return (
    <main className="kit">
      <header className="kit-header">
        <h1>Component kit</h1>
        <p>Foundation components and interaction states.</p>
        <p className="money kit-figure">{formatNaira(245032000)}</p>
      </header>

      <section>
        <h2>Buttons</h2>
        {variants.map((variant) => (
          <div className="kit-group" key={variant}>
            <h3>{variant}</h3>
            <StateExamples>
              {(state) => (
                <Button
                  variant={variant}
                  disabled={state === "disabled"}
                  loading={state === "loading"}
                  onClick={() => setNotice(variant + " button selected.")}
                >
                  Example button
                </Button>
              )}
            </StateExamples>
          </div>
        ))}
      </section>

      <section>
        <h2>Inputs</h2>
        <StateExamples>
          {(state) => (
            <Input
              label="Account label"
              placeholder="Enter a label"
              disabled={state === "disabled"}
              loading={state === "loading"}
            />
          )}
        </StateExamples>
        <div className="kit-group">
          <Input label="Account label" error="Enter a label to continue." />
        </div>
      </section>

      <section>
        <h2>One-time code</h2>
        <p>Enter or paste six digits to try the input.</p>
        <StateExamples>
          {(state) => (
            <OtpInput
              label="Code"
              disabled={state === "disabled"}
              loading={state === "loading"}
            />
          )}
        </StateExamples>
        <div className="kit-group">
          <OtpInput label="Code with error" error="Enter all six digits." />
        </div>
      </section>

      <section>
        <h2>Badges</h2>
        <div className="kit-badges">
          <Badge>Neutral</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Error</Badge>
        </div>
      </section>

      <section>
        <h2>Cards and skeletons</h2>
        <div className="kit-grid">
          <Card>Card content</Card>
          <Card loading>Card content</Card>
          <Skeleton />
        </div>
      </section>

      <section>
        <h2>Accordions</h2>
        <StateExamples>
          {(state) => (
            <Accordion
              title="Show details"
              disabled={state === "disabled"}
              loading={state === "loading"}
              defaultOpen={state === "default"}
            >
              Accordion content.
            </Accordion>
          )}
        </StateExamples>
      </section>

      <section>
        <h2>Toasts</h2>
        <div className="kit-grid">
          {states
            .filter((state) => !dismissed.includes(state))
            .map((state) => (
              <div className="kit-example" data-preview={state} key={state}>
                <span className="kit-label">{state}</span>
                <Toast
                  message="Example notification."
                  duration={0}
                  disabled={state === "disabled"}
                  loading={state === "loading"}
                  onDismiss={() =>
                    setDismissed((previous) => [...previous, state])
                  }
                />
              </div>
            ))}
        </div>
        <Button variant="secondary" onClick={() => setDismissed([])}>
          Reset toasts
        </Button>
        {notice && <Toast message={notice} onDismiss={dismissNotice} />}
      </section>

      <section>
        <h2>Modal and bottom sheet</h2>
        <StateExamples>
          {(state) => (
            <Button
              disabled={state === "disabled"}
              loading={state === "loading"}
              onClick={() => setDialog("modal")}
            >
              Open modal
            </Button>
          )}
        </StateExamples>
        <div className="kit-badges kit-group">
          <Button variant="secondary" onClick={() => setDialog("sheet")}>
            Open bottom sheet
          </Button>
          <Button variant="secondary" onClick={() => setDialog("loading")}>
            Open loading modal
          </Button>
        </div>
        <Modal
          open={dialog !== null}
          onClose={closeDialog}
          title={dialog === "sheet" ? "Bottom sheet" : "Example modal"}
          sheet={dialog === "sheet"}
          loading={dialog === "loading"}
        >
          <p>Example dialog content.</p>
          <Button onClick={closeDialog}>Done</Button>
        </Modal>
      </section>
    </main>
  );
}
