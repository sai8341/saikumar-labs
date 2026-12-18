import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { clinicEnquiryUrl } from "../constants";
import type { ClinicEnquiryPlacement } from "../types";

export default function ClinicEnquiryButton({ placement }: { placement: ClinicEnquiryPlacement }) {
  return (
    <Button
      href={clinicEnquiryUrl}
      external
      className="w-full sm:w-auto !px-5"
      trackLabel={`clinic_lead_systems_${placement}_whatsapp`}
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      Enquire on WhatsApp
    </Button>
  );
}
