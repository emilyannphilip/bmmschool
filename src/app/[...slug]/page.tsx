import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { InnerPage } from "@/components/inner-page";
import { legacyDestination, pages } from "@/lib/pages";

type RouteProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return Object.keys(pages).map((path) => ({ slug: path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = pages["/" + slug.join("/")];
  return page ? { title: page.title, description: page.description } : { title: "Page not found" };
}

export default async function SchoolRoute({ params }: RouteProps) {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  const page = pages[path];
  if (!page) {
    const destination = legacyDestination(slug);
    if (destination) redirect(destination);
    notFound();
  }
  return <InnerPage path={path} page={page} />;
}
