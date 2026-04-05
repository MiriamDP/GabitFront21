import { Component, input } from '@angular/core';
import { Mission } from '../../interfaces/mission';
import { PluralPipe } from '@shared/pipes/plural-pipe';
import { MissionCard } from '../mission-card/mission-card';

@Component({
  selector: 'app-public-missions-level',
  imports: [PluralPipe, MissionCard],
  templateUrl: './public-missions-level.html',
  styleUrl: './public-missions-level.css',
})
export class PublicMissionsLevel {
  missions=input.required<Mission[]>();

}
