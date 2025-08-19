import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'EasyWay',
      description: 'A comprehensive web-based luggage transportation service that revolutionizes urban travel by enabling travelers to explore cities hands-free.',
      longDescription: 'EasyWay is a sophisticated platform that connects travelers with secure luggage transportation services across the city. The application features real-time tracking, smart routing algorithms, and seamless partner coordination to ensure safe and efficient luggage handling.',
      technologies: ['HTML5', 'CSS3', 'Bootstrap 5', 'Angular 15', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'Modern responsive design with mobile-first approach',
        'Real-time luggage tracking with live status updates',
        'Smart routing algorithms for optimal delivery paths',
        'Secure partner network management system',
        'Integrated booking and payment processing',
        'Customer support chat integration',
        'Multi-language support for international travelers',
        'Advanced security measures with insurance coverage'
      ],
      category: 'Web Application',  
      status: 'Live',
      image: 'assets/images/easyway-project.jpg',
      demoUrl: 'https://easy-way-ur.netlify.app/',
      githubUrl: 'https://github.com/DastagiriReddy19',
      highlights: [
        'Production-ready application serving real users',
        'Scalable architecture handling multiple concurrent bookings',
        'Advanced state management with real-time synchronization',
        'Comprehensive testing suite with 90%+ code coverage',
        'SEO optimized with perfect Lighthouse scores',
        'Deployed on modern cloud infrastructure'
      ],
      metrics: {
        users: '500+',
        bookings: '1000+',
        rating: '4.8/5',
        uptime: '99.9%'
      }
    }
  ];

  filteredProjects = [...this.projects];
  activeFilter = 'all';

  filters = [
    { label: 'All', value: 'all' },
    { label: 'Web Apps', value: 'web' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'AI/ML', value: 'ai' }
  ];

  filterProjects(filter: string) {
    this.activeFilter = filter;
    if (filter === 'all') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(project => 
        project.category.toLowerCase().includes(filter)
      );
    }
  }
}
