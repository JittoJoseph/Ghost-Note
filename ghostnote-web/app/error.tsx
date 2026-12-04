"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FiAlertTriangle, FiRotateCw } from "react-icons/fi";
import { StatusScreen } from "@/components/StatusScreen";
import { buttonClasses } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      icon={<FiAlertTriangle />}
      tone="danger"
      title="Something went wrong"
      body="An unexpected error stopped this page from loading. Try again, or head back home."
    >
      <button onClick={() => unstable_retry()} className={buttonClasses("primary", "md", "w-full sm:w-auto")}>
        <FiRotateCw className="w-4 h-4" />
        Try again
      </button>
      <Link href="/" className={buttonClasses("secondary", "md", "w-full sm:w-auto")}>
        Back to home
      </Link>
    </StatusScreen>
  );
}
