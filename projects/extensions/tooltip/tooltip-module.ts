import { BidiModule } from '@angular/cdk/bidi';
import { OverlayModule } from '@angular/cdk/overlay';
import { CdkScrollableModule } from '@angular/cdk/scrolling';
import { NgModule } from '@angular/core';
import { MtxPipesModule } from '@ng-matero/extensions/core';
import { MtxTooltip, TooltipComponent } from './tooltip';

@NgModule({
  imports: [OverlayModule, MtxPipesModule, MtxTooltip, TooltipComponent],
  exports: [MtxTooltip, TooltipComponent, BidiModule, CdkScrollableModule],
})
export class MtxTooltipModule {}
