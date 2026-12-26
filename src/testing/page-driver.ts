import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

/** jsdom has the dialog element, but not its methods. */
export function stubDialog(): void {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
}

/** jsdom has no animations and no media queries. Animations end at once. */
export function stubAnimate(): void {
  HTMLElement.prototype.animate = () =>
    ({ finished: Promise.resolve(), cancel: () => undefined }) as unknown as Animation;
  window.matchMedia = () => ({ matches: false }) as MediaQueryList;
}

/** Uses a page the way a person does: by the names of its buttons and fields. */
export class PageDriver {
  private constructor(readonly fixture: ComponentFixture<unknown>) {}

  static async open(
    component: Type<unknown>,
    inputs: Readonly<Record<string, unknown>> = {},
  ): Promise<PageDriver> {
    const driver = new PageDriver(TestBed.createComponent(component));
    for (const [name, value] of Object.entries(inputs)) {
      driver.fixture.componentRef.setInput(name, value);
    }
    await driver.settle();
    return driver;
  }

  get element(): HTMLElement {
    return this.fixture.nativeElement as HTMLElement;
  }

  /** All text on the page, with one space between neighbouring elements. */
  get text(): string {
    const walker = document.createTreeWalker(this.element, NodeFilter.SHOW_TEXT);
    const parts: string[] = [];
    while (walker.nextNode()) {
      parts.push(walker.currentNode.textContent ?? '');
    }
    return parts.join(' ').replace(/\s+/g, ' ');
  }

  async settle(): Promise<void> {
    await this.fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve));
    await this.fixture.whenStable();
  }

  button(name: string): HTMLButtonElement {
    return this.#find('button', name);
  }

  input(name: string): HTMLInputElement {
    return this.#find('input', name);
  }

  async click(element: HTMLElement): Promise<void> {
    element.click();
    await this.settle();
  }

  async type(name: string, value: string): Promise<void> {
    const input = this.input(name);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await this.settle();
  }

  #find<K extends 'button' | 'input'>(tag: K, name: string): HTMLElementTagNameMap[K] {
    const found = [...this.element.querySelectorAll(tag)].find((element) =>
      nameOf(element).includes(name),
    );
    if (!found) {
      throw new Error(`No ${tag} named "${name}"`);
    }
    return found;
  }
}

function nameOf(element: HTMLButtonElement | HTMLInputElement): string {
  const labels = [...(element.labels ?? [])].map((label) => label.textContent).join(' ');
  return element.getAttribute('aria-label') ?? (labels || element.textContent);
}
