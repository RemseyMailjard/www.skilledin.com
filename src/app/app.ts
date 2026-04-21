import { ChangeDetectionStrategy, Component } from '@angular/core';

type ExpertiseArea = {
  title: string;
  summary: string;
  bullets: string[];
};

type ProgramTrack = {
  title: string;
  audience: string;
  format: string;
  result: string;
};

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly expertiseAreas: ExpertiseArea[] = [
    {
      title: 'AI in de praktijk',
      summary: 'Van Copilot-adoptie tot promptdesign en verantwoord gebruik van generatieve AI.',
      bullets: ['Copilot for Microsoft 365', 'Prompting en governance', 'Use cases per team']
    },
    {
      title: 'Microsoft 365 skills',
      summary: 'Werk slimmer samen met Teams, SharePoint, Power Platform en moderne werkprocessen.',
      bullets: ['Teams en collaboration', 'Power Platform fundamentals', 'Adoptie op de werkvloer']
    },
    {
      title: 'Azure capability',
      summary: 'Vergroot cloudkennis met hands-on trainingen rond security, data en platformbeheer.',
      bullets: ['Azure fundamentals', 'Security en identity', 'Data en AI services']
    }
  ];

  protected readonly programTracks: ProgramTrack[] = [
    {
      title: 'Bootcamps',
      audience: 'Voor teams die in korte tijd naar een gedeeld basisniveau moeten.',
      format: '1-2 intensieve dagen op locatie of live online.',
      result: 'Direct toepasbare kennis en een gezamenlijk vocabulaire.'
    },
    {
      title: 'Leertrajecten',
      audience: 'Voor organisaties die adoptie willen borgen over meerdere weken.',
      format: 'Combinatie van workshops, labs en coaching.',
      result: 'Meetbare groei in vaardigheid, gebruik en eigenaarschap.'
    },
    {
      title: 'Executive sessions',
      audience: 'Voor decision makers die scherpte willen op kansen, risico en roadmap.',
      format: 'Compacte strategische sessies van 90 minuten.',
      result: 'Heldere keuzes rond investering, governance en implementatie.'
    }
  ];

  protected readonly impactMetrics = [
    { value: '350+', label: 'deelnemers per jaar' },
    { value: '92%', label: 'geeft de training direct toe te passen' },
    { value: '3 focusdomeinen', label: 'AI, M365 en Azure' }
  ];

  protected readonly trustPoints = [
    'Nederlandstalige sessies met technische diepgang en businesscontext.',
    'Praktijklabs met realistische cases uit de digitale werkplek.',
    'Programma-opbouw afgestemd op rollen, volwassenheid en doelstellingen.'
  ];
}
