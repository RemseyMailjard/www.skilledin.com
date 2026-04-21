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

type SidebarLink = {
  label: string;
  hint: string;
};

type UpdateItem = {
  title: string;
  meta: string;
};

type CaseStudy = {
  client: string;
  sector: string;
  challenge: string;
  result: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

type TrainingSlot = {
  title: string;
  date: string;
  audience: string;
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

  protected readonly quickLinks: SidebarLink[] = [
    { label: 'Incompany trajecten', hint: 'Maatwerk voor teams en afdelingen' },
    { label: 'Adoptiesprints', hint: 'Snelle impact voor Copilot en M365' },
    { label: 'Azure labs', hint: 'Hands-on sessies voor cloudteams' }
  ];

  protected readonly trustPoints = [
    'Nederlandstalige sessies met technische diepgang en businesscontext.',
    'Praktijklabs met realistische cases uit de digitale werkplek.',
    'Programma-opbouw afgestemd op rollen, volwassenheid en doelstellingen.'
  ];

  protected readonly caseStudies: CaseStudy[] = [
    {
      client: 'Noordhaven Zorggroep',
      sector: 'Zorg',
      challenge: 'Teams werkten al met Microsoft 365, maar Copilot en governance waren nog niet ingericht.',
      result: 'Na een adoptiesprint werkte een derde van de teams actief met Copilot-sjablonen en duidelijke AI-richtlijnen.'
    },
    {
      client: 'Van Dijk Logistiek',
      sector: 'Logistiek',
      challenge: 'Azure-kennis zat bij een kleine groep specialisten, waardoor beheer en security kwetsbaar bleven.',
      result: 'Met een praktijktraject groeide het cloudteam naar een gedeeld fundament in identity, monitoring en landing zones.'
    },
    {
      client: 'Stad & Co Accountants',
      sector: 'Zakelijke dienstverlening',
      challenge: 'Er was veel M365-functionaliteit beschikbaar, maar zonder consistente werkwijzen in Teams en SharePoint.',
      result: 'Binnen zes weken ontstond een uniforme samenwerkaanpak met minder ruis en snellere onboarding van nieuwe collega\'s.'
    }
  ];

  protected readonly testimonial: Testimonial = {
    quote:
      'Skilledin wist precies de brug te slaan tussen techniek en adoptie. Geen abstract verhaal, maar sessies waar onze teams de volgende dag al op verder konden bouwen.',
    name: 'Marlies van den Berg',
    role: 'Manager Digital Workplace',
    company: 'Noordhaven Zorggroep'
  };

  protected readonly sidebarUpdates: UpdateItem[] = [
    {
      title: 'Nieuw: AI-adoptiescan voor Microsoft 365-teams',
      meta: 'Praktische nulmeting voor gebruik, risico en leerbehoefte'
    },
    {
      title: 'Azure fundamentals met security-by-default aanpak',
      meta: 'Voor engineers, architects en beheerders'
    },
    {
      title: 'Executive briefing over AI-governance en ROI',
      meta: 'Compact format voor MT, directie en product owners'
    }
  ];

  protected readonly trainingSlots: TrainingSlot[] = [
    {
      title: 'AI voor Microsoft 365 teams',
      date: '14 mei 2026',
      audience: 'Voor kenniswerkers, teamleads en adoptiecoordinatoren'
    },
    {
      title: 'Azure fundamentals in de praktijk',
      date: '28 mei 2026',
      audience: 'Voor IT-support, beheerders en junior cloud engineers'
    },
    {
      title: 'Executive briefing: AI-governance en roadmap',
      date: '6 juni 2026',
      audience: 'Voor MT, directie en product owners'
    }
  ];
}
