import { redirect } from "next/navigation";

export default function PoliciesRedirectPage() {
  redirect("/patient-information#policies");
}
