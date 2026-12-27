import {createContext, type RefObject} from 'react';

/** Реф scrollport ближайшего `Layout`. Вне провайдера значение `null`. */
export const LayoutScrollContext = createContext<RefObject<HTMLElement | null> | null>(null);
