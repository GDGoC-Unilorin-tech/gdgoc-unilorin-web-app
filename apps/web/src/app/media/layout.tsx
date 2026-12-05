import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import { footerData } from "../../data/footer";
import { navCta, navLinks, logoSrc } from "../../data/nav";
import { mediaRoutes } from "../../lib/media/routes";

/** The home page links are "#section"; from here they must go to "/#section". */
const toHome = (href: string) => (href.startsWith("#") ? `/${href}` : href);

const mediaNavLinks = navLinks.map((link) =>
  link.comingSoon
    ? { label: link.label, href: mediaRoutes.images }
    : { ...link, href: toHome(link.href) },
);

const mediaFooter = {
  ...footerData,
  columns: footerData.columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, href: toHome(link.href) })),
  })),
};

export default function MediaLayout({ children }: LayoutProps<"/media">) {
  return (
    <>
      <Navbar logoSrc={logoSrc} links={mediaNavLinks} cta={navCta} />
      {children}
      <Footer {...mediaFooter} />
    </>
  );
}
