import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { CardSpotlightDirective } from '../../directives/card-spotlight.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ScrollAnimateDirective, MagneticDirective, CardSpotlightDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm: FormGroup;
  loading = signal(false);
  success = signal(false);
  copied = signal(false);
  errorMessage = signal<string | null>(null);

  contactEmail = 'sidhartht.online@gmail.com';

  socialLinks = [
    { name: 'GitHub', username: 'SidharthT-TechExpert', url: 'https://github.com/SidharthT-TechExpert', icon: 'github' },
    { name: 'LinkedIn', username: 'imsidharth-techexpert', url: 'https://linkedin.com/in/imsidharth-techexpert', icon: 'linkedin' },
    { name: 'Portfolio', username: 'sidhartht.online', url: 'https://sidhartht.online', icon: 'globe' },
    { name: 'YouTube', username: '@ImSidhartht', url: 'https://youtube.com/@ImSidhartht', icon: 'youtube' },
    { name: 'Telegram', username: 'Sidharth_T', url: 'https://t.me/Sidharth_T', icon: 'telegram' },
    { name: 'Instagram', username: 'im_sidhar_th', url: 'https://instagram.com/im_sidhar_th', icon: 'instagram' }
  ];

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get nameControl() { return this.contactForm.get('name'); }
  get emailControl() { return this.contactForm.get('email'); }
  get messageControl() { return this.contactForm.get('message'); }

  copyEmail(): void {
    navigator.clipboard.writeText(this.contactEmail).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.success.set(false);
    this.errorMessage.set(null);

    this.contactService.send(this.contactForm.value).subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        this.contactForm.reset();
        setTimeout(() => this.success.set(false), 6000);
      },
      error: (err) => {
        this.loading.set(false);
        const msg = err.error?.message || 'Something went wrong. Please try again.';
        this.errorMessage.set(msg);
        setTimeout(() => this.errorMessage.set(null), 6000);
      }
    });
  }
}