import { cx } from '@/lib/utils';

export function Section(props: {
  id?: string;
  kicker?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={props.id} className={cx('py-10 md:py-14', props.className)}>
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="border-t border-line pt-6">
          {props.kicker ? (
            <p className="text-xs uppercase tracking-kicker text-muted mb-2">
              {props.kicker}
            </p>
          ) : null}
          <h2 className="font-serif text-2xl md:text-[32px] leading-tight">
            {props.title}
          </h2>
        </div>
        <div className="mt-6">{props.children}</div>
      </div>
    </section>
  );
}
