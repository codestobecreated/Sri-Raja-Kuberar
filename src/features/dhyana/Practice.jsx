/** Dark panel of the meditation timer and the japa counter: the circle at the left, words and buttons at the right */
export const Practice = ({ circle, title, text, children }) => (
  <div className="rounded-card night-bg text-white px-5 py-8 md:p-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
    {circle}
    <div className="min-w-0"><h2 className="text-2xl md:text-3xl font-bold leading-snug text-gold-200">{title}</h2><p className="mt-2 text-lg text-stone-200 max-w-md">{text}</p>{children}</div>
  </div>
);
