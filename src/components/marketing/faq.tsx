import { Accordion } from "@/components/ui/accordion";

// TODO-LEGAL: Review answers about availability, fees, timing and coverage.
const questions = [
  { question: "How do I open an account?", answer: "Account opening will be available when the sign-up flow is ready." },
  { question: "What do I need to get started?", answer: "The final requirements are awaiting review." },
  { question: "Can I send money to another bank?", answer: "Transfer availability and timing · TODO-LEGAL pending." },
  { question: "What fees will I pay?", answer: "Fees · TODO-LEGAL pending." },
  { question: "Are deposits covered?", answer: "Deposit coverage · TODO-LEGAL pending." },
  { question: "How can I contact support?", answer: "Support contact details and hours · TODO-LEGAL pending." },
];

export function Faq() {
  return (
    <section className="mk-faq mk-light mk-section" id="faq">
      <div className="mk-wrap mk-faq-grid">
        <div className="mk-section-heading">
          <span className="mk-eyebrow">FAQ</span>
          <h2>Questions and answers.</h2>
        </div>
        <div className="mk-faq-interactive">
          {questions.map(item => <Accordion key={item.question} title={item.question}>{item.answer}</Accordion>)}
        </div>
        <noscript>
          <style>{".mk-faq-interactive{display:none}.mk-faq-static{display:grid}"}</style>
          <div className="mk-faq-static">
            {questions.map(item => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}
          </div>
        </noscript>
      </div>
    </section>
  );
}
