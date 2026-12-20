import { Wifi } from "lucide-react";
import { brand } from "@/config/brand";

export function PaymentCard() {
  return (
    <div className="mk-payment-card" aria-hidden="true">
      <svg className="mk-card-lines" viewBox="0 0 400 250" fill="none">
        <path d="M-20 220C100 40 215 260 430 20M-20 235C100 55 230 275 430 35M-20 250C100 70 245 290 430 50M-20 265C100 85 260 305 430 65" />
      </svg>
      <div className="mk-card-top"><span>{brand.name}</span><Wifi size={22} strokeWidth={1.75} /></div>
      <div className="mk-card-chip"><span /></div>
      <div className="mk-card-bottom"><span>Virtual card</span><span>•••• 2048</span></div>
    </div>
  );
}
