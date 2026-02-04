type WidgetProps = {
  title: string;
  description: string;
  badge?: string;
};

const Widget = ({ title, description, badge }: WidgetProps) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
        {badge ? (
          <span className="rounded-full border border-slate-700 px-2 py-0.5 text-xs text-slate-400">
            {badge}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
};

export default Widget;
