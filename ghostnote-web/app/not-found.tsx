import type { Metadata } from "next";
import Link from "next/link";
import { FaGhost } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import { StatusScreen } from "@/components/StatusScreen";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <StatusScreen
      icon={<FaGhost />}
      code="404"
      title="Nothing to see here"
      body="This page vanished, or it was never here to begin with."
    >
      <Link href="/" className={buttonClasses("primary", "md", "w-full sm:w-auto")}>
        <FiArrowLeft className="w-4 h-4" />
        Back to home
      </Link>
      <Link href="/dashboard" className={buttonClasses("secondary", "md", "w-full sm:w-auto")}>
        Go to dashboard
      </Link>
    </StatusScreen>
  );
}
