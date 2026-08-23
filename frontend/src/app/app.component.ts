import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomCursorComponent } from './components/custom-cursor/custom-cursor.component';
import { ThreeBackgroundComponent } from './components/three-background/three-background.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { IntegrationsComponent } from './components/integrations/integrations.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { WorkflowComponent } from './components/workflow/workflow.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CustomCursorComponent,
    ThreeBackgroundComponent,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    IntegrationsComponent,
    SkillsComponent,
    ProjectsComponent,
    WorkflowComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  showBackToTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}