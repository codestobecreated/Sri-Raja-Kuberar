export const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

/** Heading and form of one step in the login window */
export const LoginFrame = ({ title, text, children }) => (
  <>
    <div className="pr-10">
      <h2 className="text-2xl font-bold leading-snug text-temple-900 sm:text-3xl">{title}</h2>
      {text && <p className="mt-1 text-lg leading-relaxed text-stone-700">{text}</p>}
    </div>
    <div className="mt-6">{children}</div>
  </>
);
