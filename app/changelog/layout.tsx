import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { SiteFooter } from '@/components/site-footer';
import { HomeSiteHeader } from '@/components/site-header';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/changelog'>) {
  return (
    <HomeLayout
      className="[--fd-layout-width:100%]"
      slots={{ header: HomeSiteHeader }}
      {...baseOptions()}
    >
      {children}
      <SiteFooter />
    </HomeLayout>
  );
}
