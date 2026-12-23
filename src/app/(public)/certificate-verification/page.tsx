import React, { Suspense } from "react";
import CertificateVerificationClient from "./CertificateVerificationClient";
import Loading from "./loading";

export default function CertificateVerificationPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CertificateVerificationClient />
    </Suspense>
  );
}
