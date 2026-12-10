import { services } from "@/content/services";
import { Brand } from "@/components/ui/brand";
import { StrategyButton } from "@/components/ui/button";
import { HeaderNavigation } from "./header-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <HeaderNavigation serviceLinks={services.map(({ slug, title }) => ({ href: `/services/${slug}`, title }))} />
        <div className="header-cta"><StrategyButton /></div>
      </div>
    </header>
  );
}
