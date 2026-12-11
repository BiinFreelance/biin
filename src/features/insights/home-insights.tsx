import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getAllPosts, toInsightSummary } from "@/lib/insights";
import { InsightCard } from "./insight-card";
import { HomeInsightsCarousel } from "./home-insights-carousel";
import styles from "./insights.module.css";

export function HomeInsights() {
  const posts = getAllPosts();
  const featured = posts.find((post) => post.featured);
  if (!featured) return null;
  const rest = posts.filter((post) => post.slug !== featured.slug).slice(0, 5);
  const selected = [featured, ...rest].map(toInsightSummary);
  return (
    <section
      className="theme-light bg-bg text-fg py-24 md:py-32"
      aria-labelledby="home-insights-title"
    >
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent mb-5">Insights</p>
            <h2
              id="home-insights-title"
              className="type-h2 max-w-3xl font-semibold"
            >
              Ideas from the people building and growing brands.
            </h2>
          </div>
          <ButtonLink href="/insights" variant="outline" arrow>
            View all insights
          </ButtonLink>
        </div>
        <div
          className={`${styles.homeGrid} hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-12`}
        >
          <div className="xl:col-span-7 xl:row-span-2">
            <InsightCard post={featured} variant="feature" />
          </div>
          {rest.slice(0, 2).map((post) => (
            <div key={post.slug} className="xl:col-span-5">
              <InsightCard post={post} variant="compact" />
            </div>
          ))}
          <div className="border-line grid gap-5 border-t pt-6 md:col-span-2 md:grid-cols-2 xl:col-span-12 xl:grid-cols-3">
            {rest.slice(2).map((post, index) => (
              <InsightCard
                key={post.slug}
                post={post}
                variant="headline"
                index={index + 1}
              />
            ))}
          </div>
        </div>
        <HomeInsightsCarousel posts={selected} />
      </Container>
    </section>
  );
}
