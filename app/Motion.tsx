"use client";

import { useEffect } from "react";

/**
 * 页面动效：入场显现、侧栏当前章节高亮、顶部阅读进度条。
 * 全部基于 IntersectionObserver + requestAnimationFrame，滚动时不做重排。
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-nav]"),
    );

    // 入场显现：进入视口后加 .is-visible，只触发一次
    const reveal = (element: Element) => element.classList.add("is-visible");

    // 首屏元素不等观察器回调，挂载时直接判定，避免首帧闪烁
    const viewportHeight = window.innerHeight;
    reveals.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.92) reveal(element);
    });

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            reveal(entry.target);
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      reveals
        .filter((element) => !element.classList.contains("is-visible"))
        .forEach((element) => observer?.observe(element));
    } else {
      reveals.forEach(reveal);
    }

    // 当前章节：取视口上方约 1/3 处已经越过的最后一个章节
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute("href") ?? "";
        return href.startsWith("#")
          ? document.querySelector<HTMLElement>(href)
          : null;
      })
      .filter((element): element is HTMLElement => element !== null);

    let ticking = false;

    const update = () => {
      ticking = false;

      const scrollY = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
      root.style.setProperty("--scroll-progress", progress.toFixed(4));

      const probe = scrollY + window.innerHeight * 0.32;
      let activeIndex = 0;
      sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= probe) activeIndex = index;
      });
      navLinks.forEach((link, index) => {
        link.classList.toggle("is-active", index === activeIndex);
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
