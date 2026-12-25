import { sampleChat } from "./homeContent";

export function SampleChat() {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="overflow-hidden rounded-3xl border border-bg-border bg-[#EFEAE2] shadow-lg">
        <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
            SD
          </span>
          <p className="text-[15px] font-semibold leading-tight text-white">Smile Dental Clinic</p>
        </div>
        <ol className="space-y-2.5 px-3 py-4">
          {sampleChat.map((message) => {
            const isCustomer = message.from === "customer";
            return (
              <li key={message.text} className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[84%] rounded-xl px-3 py-2 shadow-sm ${isCustomer ? "bg-[#D9FDD3]" : "bg-white"}`}>
                  <span className="sr-only">{isCustomer ? "Customer: " : "Assistant: "}</span>
                  <p className="text-[15px] leading-snug text-[#111B21]">{message.text}</p>
                  <p className="mt-0.5 text-right text-xs text-[#5B676E]">{message.time}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-3 text-center text-sm">
        Sample chat. Smile Dental Clinic is our demo clinic.
      </figcaption>
    </figure>
  );
}
