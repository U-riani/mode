import type {Metadata} from 'next';
import Marketplace from '../../marketplace';
export const metadata:Metadata={title:'Product unavailable — mode.',robots:{index:false,follow:false}};
export default function UnavailableProductPage(){return <Marketplace unavailableProduct/>}
