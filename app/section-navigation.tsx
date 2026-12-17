'use client';

type Props<T extends string> = {
  items: readonly T[];
  selected: T;
  onChange: (item: T) => void;
  label: string;
  className?: string;
  idPrefix?: string;
};

/** The same theme-aware section controls on marketplace and profile pages. */
export function SectionNavigation<T extends string>({items,selected,onChange,label,className,idPrefix}:Props<T>){
  return <nav className={className?'tabs '+className:'tabs'} aria-label={label}>
    {items.map(item=><button type="button" key={item} id={idPrefix?idPrefix+'-'+item:undefined} aria-pressed={selected===item} onClick={()=>onChange(item)}>{item}</button>)}
  </nav>;
}
