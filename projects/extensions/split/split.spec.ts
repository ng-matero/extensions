import { BidiModule, Direction } from '@angular/cdk/bidi';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MtxSplitModule } from './split-module';

@Component({
  template: `
    <div [dir]="pageDir()" style="width: 404px; height: 100px">
      <mtx-split>
        <mtx-split-pane [size]="50"></mtx-split-pane>
        <mtx-split-pane [size]="50"></mtx-split-pane>
      </mtx-split>
    </div>
    <div [dir]="pageDir()" style="width: 404px; height: 100px">
      <mtx-split dir="ltr">
        <mtx-split-pane [size]="50"></mtx-split-pane>
        <mtx-split-pane [size]="50"></mtx-split-pane>
      </mtx-split>
    </div>
  `,
  imports: [BidiModule, MtxSplitModule],
})
class TestHostComponent {
  pageDir = signal<Direction>('ltr');
}

describe('MtxSplit', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  /** Drags the gutter of the split at the given index and returns how far the gutter moved. */
  function dragGutterBy(splitIndex: number, distance: number) {
    const splitEl = fixture.nativeElement.querySelectorAll('mtx-split')[splitIndex] as HTMLElement;
    const gutterEl = splitEl.querySelector('.mtx-split-gutter') as HTMLElement;
    const start = gutterEl.getBoundingClientRect().left;

    gutterEl.dispatchEvent(new MouseEvent('mousedown', { clientX: start, clientY: 10 }));
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: start + distance, clientY: 10 }));
    document.dispatchEvent(new MouseEvent('mouseup', { clientX: start + distance, clientY: 10 }));

    return Math.round(gutterEl.getBoundingClientRect().left - start);
  }

  it('should move the gutter with the pointer in LTR', () => {
    expect(dragGutterBy(0, 40)).toBe(40);
  });

  it('should move the gutter with the pointer when the page is RTL', () => {
    fixture.componentInstance.pageDir.set('rtl');
    fixture.detectChanges();

    expect(dragGutterBy(0, 40)).toBe(40);
  });

  it('should keep an explicit `dir` when the page is RTL', () => {
    fixture.componentInstance.pageDir.set('rtl');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('mtx-split')[1].getAttribute('dir')).toBe('ltr');
    expect(dragGutterBy(1, 40)).toBe(40);
  });
});
