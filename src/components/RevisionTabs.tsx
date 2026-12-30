import React, {useEffect, useRef} from 'react';
import {useHistory} from '@docusaurus/router';
import Tabs from '@theme/Tabs';

type RevisionTabsProps = {
  children: React.ReactNode;
  defaultValue?: string;
  values?: {label: string; value: string}[];
  queryString?: string | boolean;
  groupId?: string;
  className?: string;
  block?: boolean;
};

export default function RevisionTabs({
  children,
  className,
  ...tabsProps
}: RevisionTabsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const history = useHistory();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getHashTarget = (hash: string) => {
      if (!hash || !hash.startsWith('#')) return null;
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (!target || !container.contains(target)) return null;
      const panel = target.closest('[role="tabpanel"]');
      if (!panel) return null;
      return {id, panel: panel as HTMLElement};
    };

    const activateTabForPanel = (panel: HTMLElement) => {
      const panels = Array.from(
        container.querySelectorAll('[role="tabpanel"]'),
      );
      const index = panels.indexOf(panel);
      if (index < 0) return;
      const tabs = Array.from(
        container.querySelectorAll('ul[role="tablist"] > li[role="tab"]'),
      ) as HTMLElement[];
      const tab = tabs[index];
      if (tab && tab.getAttribute('aria-selected') !== 'true') {
        tab.click();
      }
    };

    const scrollToTarget = (id: string) => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({block: 'start'});
        });
      });
    };

    const handleHash = () => {
      const match = getHashTarget(window.location.hash);
      if (!match) return;
      activateTabForPanel(match.panel);
      scrollToTarget(match.id);
    };

    // Wait for the query-string tab selection to settle before applying a
    // conflicting hash target (for example ?revision=v2#camera).
    const initialHashTimer = window.setTimeout(handleHash, 0);
    window.addEventListener('hashchange', handleHash);

    const handleTabClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !target.closest('ul[role="tablist"]')) return;
      window.requestAnimationFrame(() => {
        const match = getHashTarget(window.location.hash);
        if (match && match.panel.hidden) {
          history.replace({...history.location, hash: ''});
        }
      });
    };

    container.addEventListener('click', handleTabClick);
    return () => {
      window.clearTimeout(initialHashTimer);
      window.removeEventListener('hashchange', handleHash);
      container.removeEventListener('click', handleTabClick);
    };
  }, [history]);

  return (
    <div
      ref={containerRef}
      className={`revision-tabs${className ? ` ${className}` : ''}`}>
      <Tabs {...tabsProps}>{children}</Tabs>
    </div>
  );
}
