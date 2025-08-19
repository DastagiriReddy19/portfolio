import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'reddynookala2005@gmail.com',
      link: 'mailto:reddynookala2005@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91 8497909628',
      link: 'tel:+918497909628'
    },
    {
      icon: '🌐',
      title: 'GitHub',
      value: 'DastagiriReddy19',
      link: 'https://github.com/DastagiriReddy19'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'India',
      link: '#'
    }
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
      console.log('Form submitted:', this.contactForm);
      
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
             this.contactForm.subject && 
             this.contactForm.message);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
