export type QuiltOverlayModeType = 'modal' | 'overlay';

export type QuiltOverlayDirectionType =
    'center' | 'top' | 'top-start' | 'top-end'
    | 'bottom' | 'bottom-start' | 'bottom-end'
    | 'left' | 'left-start' | 'left-end'
    | 'right' | 'right-start' | 'right-end';

export interface QuiltOverlayResponsiveOptions {
    style?: Record<string, string>;
    styleClass?: string;
    contentStyle?: Record<string, string>;
    contentStyleClass?: string;
    breakpoint?: string;
    direction?: QuiltOverlayDirectionType;
}

export interface QuiltOverlayListenerOptions {
    type: 'scroll' | 'outside' | 'resize' | 'keydown';
    mode: QuiltOverlayModeType;
    valid: boolean;
}

export type QuiltOverlayListener = (event: Event, options: QuiltOverlayListenerOptions) => boolean;

export interface QuiltOverlayShowEvent {
    overlay?: HTMLElement;
    target?: HTMLElement;
    mode?: QuiltOverlayModeType;
}

export interface QuiltOverlayHideEvent extends QuiltOverlayShowEvent {}

export interface QuiltOverlayOptions {
    mode?: QuiltOverlayModeType;
    style?: Record<string, string>;
    styleClass?: string;
    contentStyle?: Record<string, string>;
    contentStyleClass?: string;
    target?: HTMLElement | string;
    appendTo?: 'body' | HTMLElement;
    autoZIndex?: boolean;
    baseZIndex?: number;
    hideOnEscape?: boolean;
    listener?: QuiltOverlayListener;
    responsive?: QuiltOverlayResponsiveOptions;
    onBeforeShow?: (event: QuiltOverlayShowEvent) => void;
    onShow?: (event: QuiltOverlayShowEvent) => void;
    onBeforeHide?: (event: QuiltOverlayHideEvent) => void;
    onHide?: (event: QuiltOverlayHideEvent) => void;
}
