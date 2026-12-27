import { ChangeDetectionStrategy, Component } from '@angular/core';
import { media } from '../../../../core/config/media.config';
import { VideoGallery } from '../../../../shared/components/video-gallery/video-gallery';
import { Own4x4 } from '../../components/own-4x4/own-4x4';
import { Footer } from '../../../../shared/components/footer/footer';
import { Navbar } from '../../../../shared/components/navbar/navbar';
import { CallToAction } from '../../components/call-to-action/call-to-action';
import { ExperienceList } from '../../components/experience-list/experience-list';
import { Hero } from '../../components/hero/hero';
import { HowItWorks } from '../../components/how-it-works/how-it-works';
import { WhyMalnad } from '../../components/why-malnad/why-malnad';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, Hero, ExperienceList, Own4x4, VideoGallery, WhyMalnad, HowItWorks, CallToAction, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <app-navbar />
    <main id="main-content" tabindex="-1">
      <app-hero />
      <app-experience-list />
      <app-own-4x4 />
      @if (videos.length) { <app-video-gallery [videos]="videos" /> }
      <app-why-malnad />
      <app-how-it-works />
      <app-call-to-action />
    </main>
    <app-footer />
  `,
})
export class Home {
  protected readonly videos = media.videos;
}
