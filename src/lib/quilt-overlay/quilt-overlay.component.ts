import { Component, computed, input, output, model, signal, inject, ElementRef, viewChild, OnInit, OnDestroy, ViewEncapsulation } from '@angular/core';
import { QuiltOverlayService } from '../../shared/quilt-overlay-service';
import { QuiltOverlayModeType, QuiltOverlayOptions, QuiltOverlayResponsiveOptions, QuiltOverlayListener, QuiltOverlayShowEvent, QuiltOverlayHideEvent } from './quilt-overlay.types';

@Component({
    selector: 'q-overlay',
    templateUrl: './quilt-overlay.component.html',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'hostClass()'
    }
})
export class QuiltOverlay {
    readonly visible = model(false);
    readonly mode = input<QuiltOverlayModeType | undefined>();
    readonly target = input<HTMLElement | string | undefined>();
    readonly appendTo = input<'body' | HTMLElement | undefined>();
    readonly options = input<QuiltOverlayOptions | undefined>();
    readonly responsive = input<QuiltOverlayResponsiveOptions | undefined>();
    readonly listener = input<QuiltOverlayListener | undefined>();
    readonly autoZIndex = input<boolean | undefined>();
    readonly baseZIndex = input<number | undefined>();
    readonly hideOnEscape = input<boolean | undefined>();

    readonly onBeforeShow = output<QuiltOverlayShowEvent>();
    readonly onShow = output<QuiltOverlayShowEvent>();
    readonly onBeforeHide = output<QuiltOverlayHideEvent>();
    readonly onHide = output<QuiltOverlayHideEvent>();

    private host = inject(ElementRef);
    private overlayService = inject(QuiltOverlayService);
    private rootEl = viewChild<ElementRef>('root');
    private contentEl = viewChild<ElementRef>('content');

    private documentClickListener: ((event: Event) => void) | null = null;
    private documentResizeListener: (() => void) | null = null;
    private documentKeyboardListener: ((event: KeyboardEvent) => void) | null = null;
    private parentDragSubscription: { unsubscribe: () => void } | null = null;

    private $mode = computed(() => this.mode() ?? this.options()?.mode);
    private $listener = computed(() => this.listener() ?? this.options()?.listener);
    private $autoZIndex = computed(() => this.autoZIndex() ?? this.options()?.autoZIndex ?? true);
    private $baseZIndex = computed(() => this.baseZIndex() ?? this.options()?.baseZIndex ?? 10);
    private $hideOnEscape = computed(() => this.hideOnEscape() ?? this.options()?.hideOnEscape ?? true);
    private $responsive = computed(() => this.responsive() ?? this.options()?.responsive);
    private $target = computed(() => this.target() ?? this.options()?.target);

    readonly modal = computed(() => {
        if (typeof window === 'undefined') return false;
        if (this.$mode() === 'modal') return true;
        const res = this.$responsive();
        if (res?.breakpoint) {
            return window.matchMedia(`(max-width: ${res.breakpoint})`).matches;
        }
        return false;
    });

    readonly direction = computed(() => this.$responsive()?.direction ?? 'center');

    readonly menuUp = signal(false);

    private onResize = () => {
        if (this.visible() && !this.modal()) this.updateMenuDirection();
    };

    private updateMenuDirection(): void {
        const rect = this.host.nativeElement.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        this.menuUp.set(spaceBelow < spaceAbove);
    }

    readonly hostClass = computed(() => {
        return this.modal() ? 'q-overlay-host modal' : 'q-overlay-host';
    });

    readonly rootClass = computed(() => {
        const classes = ['q-overlay-root'];
        if (this.modal()) {
            classes.push('q-overlay-modal');
            classes.push(`q-overlay-${this.direction()}`);
        } else if (this.menuUp()) {
            classes.push('up');
        }
        return classes.join(' ');
    });

    readonly contentClass = computed(() => {
        const classes = ['q-overlay-content'];
        const styleClass = this.modal()
            ? this.$responsive()?.styleClass
            : this.options()?.styleClass;
        if (styleClass) classes.push(styleClass);
        return classes.join(' ');
    });

    readonly rootStyle = computed(() => {
        const style = this.modal()
            ? this.$responsive()?.style
            : this.options()?.style;
        return style ?? {};
    });

    readonly contentStyle = computed(() => {
        const style = this.modal()
            ? this.$responsive()?.contentStyle
            : this.options()?.contentStyle;
        return style ?? {};
    });

    ngOnInit(): void {
        if (typeof window !== 'undefined') {
            this.bindDocumentClickListener();
            this.bindDocumentResizeListener();
            this.bindDocumentKeyboardListener();
            window.addEventListener('resize', this.onResize);
        }
    }

    toggle(): void {
        if (this.visible()) {
            this.hide();
        } else {
            this.show();
        }
    }

    show(): void {
        if (!this.modal()) this.updateMenuDirection();
        this.visible.set(true);
        this.setZIndex();
        this.bindListeners();
        const event: QuiltOverlayShowEvent = {
            overlay: this.host.nativeElement,
            target: this.resolveTarget(),
            mode: this.modal() ? 'modal' : 'overlay'
        };
        this.onBeforeShow.emit(event);
        this.options()?.onBeforeShow?.(event);
        this.onShow.emit(event);
        this.options()?.onShow?.(event);
    }

    hide(): void {
        if (!this.visible()) return;
        const event: QuiltOverlayHideEvent = {
            overlay: this.host.nativeElement,
            target: this.resolveTarget(),
            mode: this.modal() ? 'modal' : 'overlay'
        };
        this.onBeforeHide.emit(event);
        this.options()?.onBeforeHide?.(event);
        this.visible.set(false);
        this.unbindListeners();
        this.clearZIndex();
        this.onHide.emit(event);
        this.options()?.onHide?.(event);
    }

    private resolveTarget(): HTMLElement | undefined {
        const t = this.$target();
        if (t instanceof HTMLElement) return t;
        if (typeof t === 'string') return document.querySelector(t) ?? undefined;
        // Modal: target the content so backdrop clicks are "outside" and close.
        // Overlay: target the host (trigger) so menu clicks are "outside" and close.
        if (this.modal()) return this.contentEl()?.nativeElement ?? this.host.nativeElement;
        return this.host.nativeElement;
    }

    private setZIndex(): void {
        if (!this.$autoZIndex()) return;
        const el = this.rootEl()?.nativeElement ?? this.host.nativeElement;
        el.style.zIndex = String(this.$baseZIndex() + this.overlayService.getZIndex());
    }

    private clearZIndex(): void {
        const el = this.rootEl()?.nativeElement ?? this.host.nativeElement;
        this.overlayService.clearZIndex(el);
    }

    private bindListeners(): void {
        this.bindParentDragListener();
    }

    private unbindListeners(): void {
        this.unbindParentDragListener();
    }

    private bindParentDragListener(): void {
        if (this.parentDragSubscription) return;
        this.parentDragSubscription = this.overlayService.parentDragObservable.subscribe((container: HTMLElement) => {
            const targetEl = this.resolveTarget();
            if (targetEl && container.contains(targetEl)) this.hide();
        });
    }

    private unbindParentDragListener(): void {
        if (this.parentDragSubscription) {
            this.parentDragSubscription.unsubscribe();
            this.parentDragSubscription = null;
        }
    }

    private bindDocumentClickListener(): void {
        if (this.documentClickListener) return;
        this.documentClickListener = (event: Event) => {
            if (!this.visible()) return;
            const targetEl = this.resolveTarget();
            const node = event.target as Node;
            const isOutside = !(targetEl && (targetEl === node || targetEl.contains(node)));
            const valid = isOutside && (event as MouseEvent).which !== 3;
            const listener = this.$listener();
            if (listener ? listener(event, { type: 'outside', mode: this.modal() ? 'modal' : 'overlay', valid }) : valid) {
                this.hide();
            }
        };
        document.addEventListener('click', this.documentClickListener);
    }

    private unbindDocumentClickListener(): void {
        if (this.documentClickListener) {
            document.removeEventListener('click', this.documentClickListener);
            this.documentClickListener = null;
        }
    }

    private bindDocumentResizeListener(): void {
        if (this.documentResizeListener) return;
        this.documentResizeListener = () => {
            if (!this.visible()) return;
            const listener = this.$listener();
            if (listener ? listener(new Event('resize'), { type: 'resize', mode: this.modal() ? 'modal' : 'overlay', valid: true }) : true) {
                this.hide();
            }
        };
        window.addEventListener('resize', this.documentResizeListener);
    }

    private unbindDocumentResizeListener(): void {
        if (this.documentResizeListener) {
            window.removeEventListener('resize', this.documentResizeListener);
            this.documentResizeListener = null;
        }
    }

    private bindDocumentKeyboardListener(): void {
        if (this.documentKeyboardListener) return;
        this.documentKeyboardListener = (event: KeyboardEvent) => {
            if (!this.visible()) return;
            if (!this.$hideOnEscape() || event.code !== 'Escape') return;
            const listener = this.$listener();
            if (listener ? listener(event, { type: 'keydown', mode: this.modal() ? 'modal' : 'overlay', valid: true }) : true) {
                this.hide();
            }
        };
        window.addEventListener('keydown', this.documentKeyboardListener);
    }

    private unbindDocumentKeyboardListener(): void {
        if (this.documentKeyboardListener) {
            window.removeEventListener('keydown', this.documentKeyboardListener);
            this.documentKeyboardListener = null;
        }
    }

    ngOnDestroy(): void {
        this.hide();
        this.unbindListeners();
        this.unbindDocumentClickListener();
        this.unbindDocumentResizeListener();
        this.unbindDocumentKeyboardListener();
        if (typeof window !== 'undefined') {
            window.removeEventListener('resize', this.onResize);
        }
    }
}
