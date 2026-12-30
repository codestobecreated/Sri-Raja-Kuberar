/** Bar with choices above a list; it stays below the header while the list scrolls. anchor: a ref for showListTop() */
export const StickyBar = ({ anchor, children }) => (
  <>
    <div ref={anchor} className="scroll-mt-[4.5rem]" />
    <div className="z-20 bg-cream border-b border-sandal [@media(min-height:560px)]:sticky top-[4.5rem]"><div className="max-w-7xl mx-auto px-4">{children}</div></div>
  </>
);

/** After a new choice: shows the list from its first item, if the page was scrolled further down */
export function showListTop({ current: el }) {
  if (el.getBoundingClientRect().top < parseFloat(getComputedStyle(el).scrollMarginTop)) el.scrollIntoView({ behavior: 'instant' }); // part of it is behind the header
}
