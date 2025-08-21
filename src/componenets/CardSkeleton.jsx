import React from 'react';

function CardSkeleton() {
  return (
    <div className='w-sm bg-slate-200 flex flex-col items-center justify-center p-5 gap-5 rounded-md animate-pulse'>
      <div className='h-20 w-20 rounded-full bg-slate-400'></div>
      <div className='h-6 w-3/4 rounded bg-slate-400'></div>
      <div className='h-4 w-1/2 rounded bg-slate-400'></div>
    </div>
  );
}

export default CardSkeleton;