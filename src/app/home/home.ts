import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule } from '@angular/common';
import { faChevronDown, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

interface SkillIcon {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, Footer, CommonModule, FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {
  faChevronDown = faChevronDown;
  faArrowExternal = faArrowUpRightFromSquare;

  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

 projects = [
  {
    type: 'video',
    src: 'assets/videos/sampleproj.mp4',
    title: 'Fujitsu Bootcamp Final Project',
    tech: ['MEAN Stack']
  },
  {
    type: 'video',
    src: 'assets/videos/weservclone.mp4',
    title: 'Weserv Home page Clone',
    tech: ['Angular']
  },
  {
    type: 'video',
    src: 'assets/videos/jctechservices.mp4',
    title: 'JC Tech Services',
    tech: ['GoHighLevel'],
    link: 'https://jamescarlbernabe25-cmd.github.io/ghl-portfolio/JC_Tech_Services.html'
  },
  {
    type: 'video',
    src: 'assets/videos/smilesmiledental.mp4',
    title: 'Smiles Smile Dental',
    tech: ['GoHighLevel'],
    link: 'https://jamescarlbernabe25-cmd.github.io/ghl-portfolio/Smile_Smile_Dental.html'
  },
  
  {
    type: 'video',
    src: 'assets/videos/efs.mp4',
    title: 'EFS Apparels Concept',
    tech: ['Figma'],
    link: 'https://www.figma.com/proto/5sOz00aRtRfnhfOSZHZW4O/Untitled?node-id=891-1316&t=ZtcWc5iPhEwied9J-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=891%3A1316&show-proto-sidebar=1'
  },
  {
    type: 'video',
    src: 'assets/videos/danielscoffee.mp4',
    title: 'Daniels Coffee Concept Redesign',
    tech: ['Figma'],
    link: 'https://www.figma.com/proto/5sOz00aRtRfnhfOSZHZW4O/Untitled?node-id=928-488&t=ZtcWc5iPhEwied9J-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=928%3A488'
  }
];


  scrollToProjects(element: HTMLElement) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  ngAfterViewInit() {
    const items = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal')
    );

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }

    // Smooth scrolling for anchors / scrollIntoView (restored on destroy)
    document.documentElement.style.scrollBehavior = 'smooth';

    this.observer = new IntersectionObserver(
      entries => {
        let stagger = 0;
        entries.forEach(entry => {
          const el = entry.target as HTMLElement;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            // Scrolling down -> rises from below. Scrolling up -> drops in from above.
            el.style.transitionDelay = `${stagger++ * 90}ms`;
            el.classList.remove('from-above');
            el.classList.add('is-visible');
            el.addEventListener(
              'transitionend',
              () => (el.style.transitionDelay = ''),
              { once: true }
            );
          } else if (!entry.isIntersecting) {
            // Fully out of view: reset so it can animate again. Park it on the side
            // it left from, so it re-enters in the direction you're scrolling.
            el.style.transitionDelay = '';
            el.classList.remove('is-visible');
            el.classList.toggle('from-above', entry.boundingClientRect.top < 0);
          }
        });
      },
      { threshold: [0, 0.12], rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach(el => this.observer!.observe(el));
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    document.documentElement.style.scrollBehavior = '';
  }

skillRows: SkillIcon[][] = [
  [
    { name: 'HTML', icon: 'https://api.iconify.design/logos/html-5.svg' },
    { name: 'CSS', icon: 'https://api.iconify.design/logos/css-3.svg' },
    { name: 'JavaScript', icon: 'https://api.iconify.design/logos/javascript.svg' },
    { name: 'MEAN Stack', icon: 'assets/logos/meanstack.png' },
    { name: 'Java', icon: 'https://api.iconify.design/logos/java.svg' },
    { name: 'SQL', icon: 'assets/logos/Sql.png' }
  ],
  [
    { name: 'Figma', icon: 'https://api.iconify.design/logos/figma.svg' },
    { name: 'WordPress', icon: 'https://api.iconify.design/logos/wordpress-icon.svg' },
    { name: 'GoHighLevel', icon: 'assets/logos/ghl.png' },
    { name: 'Git', icon: 'https://api.iconify.design/logos/git-icon.svg' },
    { name: 'VBA', icon: 'assets/logos/vba.png' },
    { name: 'Google Apps Script', icon: 'assets/logos/google-apps-script.png' }
  ],
  [
    { name: 'Power Automate', icon: 'assets/logos/powerautomate.png' },
    { name: 'Zapier', icon: 'https://api.iconify.design/logos/zapier.svg' },
    { name: 'ChatGPT', icon: 'assets/logos/chatgpt.png' },
    { name: 'Claude', icon: 'assets/logos/Claude.png' },
    { name: 'Gemini', icon: 'https://api.iconify.design/logos/google-gemini.svg' },
    { name: 'Copilot', icon: 'assets/logos/copilot.png' }
  ]
];
}