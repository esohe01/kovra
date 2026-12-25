const steps = [
  { title: "Sign up with your phone", copy: "Choose a country code and enter your phone number." },
  { title: "Verify", copy: "Follow the verification steps when account opening is available." },
  { title: "Start sending", copy: "Explore payments and savings from your account." },
];

export function HowItWorks() {
  return (
    <section className="mk-how mk-light mk-section" id="how-it-works">
      <div className="mk-wrap">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">How it works</span>
          <h2>Three steps to get started.</h2>
        </div>
        <ol className="mk-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="mk-step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
