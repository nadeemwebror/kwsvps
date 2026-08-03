/**
 * StPageFlip ships no type definitions, so this describes the slice of its
 * API the flipbook uses. Widen it if more of the library is needed later.
 */
declare module "page-flip" {
  export type FlipSetting = {
    width: number;
    height: number;
    size?: "fixed" | "stretch";
    
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    drawShadow?: boolean;
    flippingTime?: number;
    usePortrait?: boolean;
    startZIndex?: number;
    autoSize?: boolean;
    maxShadowOpacity?: number;
    showCover?: boolean;
    mobileScrollSupport?: boolean;
    swipeDistance?: number;
    clickEventForward?: boolean;
    useMouseEvents?: boolean;
    disableFlipByClick?: boolean;
    startPage?: number;
  };

  export type FlipEvent = { data: number; object: PageFlip };
  export type StateEvent = { data: string; object: PageFlip };

  export class PageFlip {
    constructor(element: HTMLElement, settings: FlipSetting);
    loadFromHTML(items: NodeListOf<Element> | HTMLElement[]): void;
    loadFromImages(images: string[]): void;
    turnToPage(page: number): void;
    flipNext(corner?: "top" | "bottom"): void;
    flipPrev(corner?: "top" | "bottom"): void;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    destroy(): void;
    on(event: "flip", callback: (e: FlipEvent) => void): void;
    on(event: "changeState", callback: (e: StateEvent) => void): void;
    on(event: string, callback: (e: { data: unknown }) => void): void;
  }
}
