import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences = [
    {
      company: 'Simleduco Solutions',
      position: 'Full Stack Developer',
      period: '01-07-2025 - Ongoing',
      type: 'Internship',
      description: 'During my internship as a Full Stack Developer at Simleduco Solutions, I was actively involved in the design, development, and deployment of responsive web applications.',
      responsibilities: [
        'Worked on frontend development using Angular to build dynamic and user-friendly interfaces',
        'Contributed to backend development using Node.js and Express.js to create secure and scalable RESTful APIs',
        'Integrated APIs into frontend applications and managed application state efficiently',
        'Worked with HTML, CSS, Bootstrap, JavaScript, MongoDB, and Angular Material',
        'Participated in Agile practices including daily stand-ups, sprint planning, and code reviews',
        'Developed full-fledged applications with responsive design and seamless user experience'
      ],
      technologies: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Angular Material'],
      achievements: [
        'Successfully delivered responsive web applications',
        'Improved team collaboration through Agile practices',
        'Enhanced practical knowledge of full-stack development',
        'Strengthened professional team environment skills'
      ]
    }
  ];

  skills = [
    { name: 'Frontend Development', level: 85 },
    { name: 'Backend Development', level: 80 },
    { name: 'Database Management', level: 75 },
    { name: 'API Integration', level: 85 },
    { name: 'Agile Methodology', level: 80 },
    { name: 'Team Collaboration', level: 90 }
  ];
}
