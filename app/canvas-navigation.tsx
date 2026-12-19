'use client';
import {HomeModes,type HomeMode} from './mixed-home';
import {HomeShortcuts,type HomeShortcut} from './home-shortcuts';

/** The same mode and contextual controls remain mounted across all marketplace routes. */
export function CanvasNavigation({mode,active,onMode,onAction}:{mode:HomeMode;active:string;onMode:(mode:HomeMode)=>void;onAction:(action:HomeShortcut)=>void}){
 return <div className="canvas-navigation"><HomeModes mode={mode} onMode={onMode}/><HomeShortcuts key={mode} mode={mode} active={active} onAction={onAction}/></div>
}
