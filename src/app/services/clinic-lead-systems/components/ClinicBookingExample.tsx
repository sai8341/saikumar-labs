import { CalendarCheck, Clock3, Globe, MessageCircle } from "lucide-react";

export default function ClinicBookingExample() {
  return (
    <figure className="min-w-0 rounded-3xl border border-bg-border bg-white p-5 shadow-sm sm:p-7">
      <figcaption className="mb-5 flex items-center gap-2.5 font-semibold text-text-primary">
        <CalendarCheck aria-hidden="true" className="size-5 text-accent-primary" />
        Example patient booking flow
      </figcaption>
      <ol className="space-y-3">
        <li className="flex gap-3 rounded-2xl bg-[#FAFAF8] p-4">
          <Globe aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-primary" />
          <div>
            <p className="text-sm font-bold text-text-primary">Find the clinic</p>
            <p className="text-sm">The patient checks doctor timings and taps to book on WhatsApp.</p>
          </div>
        </li>
        <li className="flex gap-3 rounded-2xl bg-[#FAFAF8] p-4">
          <MessageCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-emerald-700" />
          <div>
            <p className="text-sm font-bold text-text-primary">Choose a slot</p>
            <p className="text-sm">The patient selects an available time and gets a confirmation in chat.</p>
          </div>
        </li>
        <li className="flex gap-3 rounded-2xl bg-[#FAFAF8] p-4">
          <Clock3 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700" />
          <div>
            <p className="text-sm font-bold text-text-primary">Confirm or reschedule</p>
            <p className="text-sm">Reminders share the clinic location and let the patient change plans in chat.</p>
          </div>
        </li>
      </ol>
    </figure>
  );
}
