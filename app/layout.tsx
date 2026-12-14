import './globals.css';
import './visual.css';
import './experience.css';
import './worlds.css';
import './motion.css';
import './delight.css';
import './campaign.css';
import './premium.css';
import './trade-rooms.css';
import './living-worlds.css';
import './radio.css';
import './community.css';
import '@fontsource-variable/manrope';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/space-grotesk';
import type {Metadata} from 'next';
import type {ReactNode} from 'react';
export const metadata:Metadata={title:'mode. — Fashion community',description:'Discover your style. Connect with independent fashion lovers. Buy, sell and explore.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}