import React, { Suspense } from "react";
import ServiceEnquiryClient from "@/components/public/ServiceEnquiryClient";

export default function ServiceEnquiryPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#fff" }} />}>
      <ServiceEnquiryClient />
    </Suspense>
  );
}
