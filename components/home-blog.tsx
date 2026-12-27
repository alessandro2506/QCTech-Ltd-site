import { getLocale, getTranslations } from "next-intl/server";
import NextLink from "next/link";
import { Link } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";

export async function HomeBlog() {
  const locale = await getLocale();
  const t = await getTranslations("blog");
  const posts = getAllPosts(locale).slice(0, 3);

  return (
    <section className="ds-section">
      <div className="ds-wrap">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--light-emphasis)] sm:text-4xl">
          {t("title")}
        </h2>
        {posts.length > 0 ? (
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug} className="ds-card">
                <NextLink
                  href={`/${locale}/blog/${post.slug}`}
                  className="block h-full p-5 font-semibold leading-snug text-[var(--light-navy)] transition hover:text-[var(--light-primary)]"
                >
                  {post.title}
                </NextLink>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-8">
          <Link
            href="/blog"
            className="font-semibold text-[var(--light-primary)] hover:underline"
          >
            {t("allArticles")}
          </Link>
        </p>
      </div>
    </section>
  );
}
