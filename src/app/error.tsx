"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main id="main-content" className="da-state"><span className="da-eyebrow">THRIVE DISABILITY INITIATIVE</span><h1>We couldn’t load this page.</h1><p>Please try again in a moment. If this continues, contact the Thrive Disability Initiative team.</p><button className="da-button da-dark" onClick={reset}>Try again</button><Link href="/" className="da-button da-outline">Return home</Link></main>; }
