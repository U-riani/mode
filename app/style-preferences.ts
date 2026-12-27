// Shared defaults and validation for the server markup, pre-paint script and React.
export const themes=['Hybrid','Editorial','Urban','Social','Japan','Cyber'] as const;
export type Theme=typeof themes[number];
export const effectsModes=['Immersive','Minimal','Clean'] as const;
export const styleStorageKey='mode-style';
export const defaultStyle={theme:'Hybrid' as Theme,effects:'Immersive'};

export function readStylePreferences(){
 try{
  const p=JSON.parse(localStorage.getItem(styleStorageKey)||'{}');
  return {
   theme:themes.includes(p?.theme)?p.theme as Theme:defaultStyle.theme,
   effects:effectsModes.includes(p?.effects)?p.effects as string:defaultStyle.effects
  };
 }catch{return {...defaultStyle}}
}

// Runs in the document head, before server-rendered marketplace markup can paint.
// Only static, repository-authored constants are inserted into the script.
export const styleBootScript=`(function(){try{
 var p=JSON.parse(localStorage.getItem(${JSON.stringify(styleStorageKey)})||'{}');
 var t=${JSON.stringify(themes)}.indexOf(p&&p.theme)!==-1?p.theme:${JSON.stringify(defaultStyle.theme)};
 var e=${JSON.stringify(effectsModes)}.indexOf(p&&p.effects)!==-1?p.effects:${JSON.stringify(defaultStyle.effects)};
 if(t!==${JSON.stringify(defaultStyle.theme)}||e!==${JSON.stringify(defaultStyle.effects)})document.documentElement.setAttribute('data-mode-boot',t);
}catch(_){}})();`;
