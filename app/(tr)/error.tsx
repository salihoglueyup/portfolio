"use client";

import { ErrorView } from "@/components/views/ErrorView";

export default function ErrorPage(props: { error: unknown; retry: () => void }) {
  return <ErrorView locale="tr" {...props} />;
}
