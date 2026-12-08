import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <section className="inner-hero">
    <div className="wrap py-12">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>Find the school information you need from the homepage or search.</p>
      <div className="button-group">
        <Button asChild><Link href="/">BMM Homepage <ArrowRight aria-hidden="true" /></Link></Button>
        <Button asChild variant="outline"><Link href="/search"><Search aria-hidden="true" />Search BMM</Link></Button>
      </div>
    </div>
  </section>;
}
