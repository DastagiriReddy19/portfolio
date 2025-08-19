import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/DastagiriReddy19',
      icon: 'github'
    },
    {
      name: 'Email',
      url: 'mailto:reddynookala2005@gmail.com',
      icon: 'email'
    },
    {
      name: 'Phone',
      url: 'tel:+918497909628',
      icon: 'phone'
    }
  ];

  onSubmit() {
    if (this.isFormValid()) {
      // Here you would typically send the form data to a backend service
      console.log('Footer form submitted:', this.contactForm);

      // For now, we'll just show an alert and reset the form
      alert('Thank you for your message! I will get back to you soon.');
      this.resetForm();
    } else {
      alert('Please fill in all required fields.');
    }
  }

  isFormValid(): boolean {
    return !!(this.contactForm.name &&
             this.contactForm.email &&
             this.contactForm.message);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      message: ''
    };
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
