import Link from "next/link";
import { siteConfig, categories } from "@/lib/mock-data";

export function PublicFooter() {
  return (
    <footer className="border-t border-editorial-border bg-editorial-surface mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-lg font-bold text-editorial-text">
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-sm text-editorial-muted max-w-sm">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-editorial-text mb-3">Categories</h4>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-editorial-muted hover:text-editorial-accent transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-editorial-text mb-3">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/login" className="text-sm text-editorial-muted hover:text-editorial-accent">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-sm text-editorial-muted hover:text-editorial-accent">
                  Sign up
                </Link>
              </li>
              <li>
                <Link href="/dashboard/become-author" className="text-sm text-editorial-muted hover:text-editorial-accent">
                  Become an Author
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-editorial-border text-center text-xs text-editorial-muted">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
