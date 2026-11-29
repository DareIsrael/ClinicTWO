import { redirect } from "next/navigation";

export default function UninsuredServicesRedirectPage() {
  redirect("/patient-information#fees");
}
