'use client';
import { Button, formValues, toast } from '@/components/ui';
import { subscribeNewsletter } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';

export function NewsletterForm() {
  const { t } = useLanguage();
  const submit = async e => {
    const form = e.currentTarget, { email } = formValues(e);
    const res = await subscribeNewsletter(email);
    if (!res?.ok) return toast('Could not subscribe right now. Please try again later.', { ms: 5000 });
    form.reset();
    toast('Subscribed! Watch your inbox for divine updates.', { icon: 'mdi:hands-pray' });
  };
  return (
    <form onSubmit={submit} className="flex gap-2 rounded-full bg-white/10 p-1.5">
      <input name="email" type="email" required placeholder="Your email address" aria-label="Email" className="flex-1 min-w-0 bg-transparent px-4 text-white placeholder:text-stone-500 !shadow-none" />
      <Button type="submit" className="shrink-0 !py-2.5">{t('subscribe')}</Button>
    </form>
  );
}
