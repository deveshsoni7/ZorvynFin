import React from 'react';
import { SearchX, Inbox } from 'lucide-react';

const EmptyState = ({ type = 'empty', title, description, action }) => {
  const isSearch = type === 'search';

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-3xl border border-slate-200 shadow-sm border-dashed">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 mb-4 border border-slate-100">
        {isSearch ? <SearchX size={32} /> : <Inbox size={32} />}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">
        {title || (isSearch ? 'No results found' : 'No entries yet')}
      </h3>
      <p className="text-slate-500 text-center max-w-sm text-sm leading-relaxed">
        {description || (isSearch 
          ? "We couldn't find any transactions matching your current filters. Try adjusting your search." 
          : "You haven't added any transactions. Once you do, they will show up here.")}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
