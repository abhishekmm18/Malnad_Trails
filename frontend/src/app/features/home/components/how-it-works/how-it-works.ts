import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.css',
})
export class HowItWorks {
  protected readonly steps = [
    {
      title: 'Choose an experience',
      text: 'Explore the options and find the kind of adventure you want.',
    },
    {
      title: 'Submit a booking enquiry',
      text: 'Share your plans with a local operator when enquiry details are available.',
    },
    {
      title: 'Confirm your adventure with the operator',
      text: 'Discuss access, timing and arrangements directly before confirming.',
    },
  ];
}
