import { redirect } from "next/navigation";

// Retire the demonstration guestbook without publishing invented messages.
export default function VisitorsBoardPage() {
  redirect("/#contact");
}
