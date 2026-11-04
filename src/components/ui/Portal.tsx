import { createPortal } from 'react-dom';

/**
 * Renders overlays (dialogs, toasts) at the end of <body>. Inside an animated
 * or transformed parent, `position: fixed` would be relative to that parent
 * instead of the screen, so overlays must not live in the page tree.
 */
export const Portal = ({ children }: { children: React.ReactNode }) => createPortal(children, document.body);
