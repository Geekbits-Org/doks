import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsShellContainer } from '@/components/site-header';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const options = baseOptions();

  return (
      <DocsLayout
        {...options}
        links={[]}
        nav={{ ...options.nav, enabled: false }}
        searchToggle={{ enabled: false }}
        themeSwitch={{ enabled: false }}
        slots={{ container: DocsShellContainer }}
        tree={source.getPageTree()}
        containerProps={{
          style: {
            '--fd-layout-width': '100%',
            '--fd-banner-height': '120px',
            '--fd-header-height': '0px',
            '--fd-docs-height': '100dvh',
          } as React.CSSProperties,
        }}
      >
        {children}
      </DocsLayout>
  );
}
