import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { QuietPhoto } from './quiet-photo';

@Component({ imports: [QuietPhoto], template: `<img appQuietPhoto alt="" [src]="src()" />` })
class Host {
  readonly src = signal('dishes/first.webp');
}

describe('QuietPhoto', () => {
  it('empties a photo that cannot load and shows the next one', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const image: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(image.src).toContain('first.webp');

    image.dispatchEvent(new Event('error'));
    expect(image.src).toMatch(/^data:image\/gif/);

    fixture.componentInstance.src.set('dishes/second.webp');
    await fixture.whenStable();
    expect(image.src).toContain('second.webp');
  });
});
