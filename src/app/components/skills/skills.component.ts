import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Web Technologies',
      icon: '🌐',
      skills: [
        { name: 'HTML', level: 90, color: '#e34f26' },
        { name: 'CSS', level: 85, color: '#1572b6' },
        { name: 'Bootstrap', level: 80, color: '#7952b3' },
        { name: 'Angular', level: 85, color: '#dd0031' },
        { name: 'Node.js', level: 80, color: '#339933' }
      ]
    },
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: [
        { name: 'JavaScript', level: 85, color: '#f7df1e' },
        { name: 'TypeScript', level: 80, color: '#3178c6' },
        { name: 'Python', level: 75, color: '#3776ab' },
        { name: 'Java', level: 70, color: '#ed8b00' },
        { name: 'C++', level: 65, color: '#00599c' }
      ]
    },
    {
      title: 'Databases & Tools',
      icon: '🛠️',
      skills: [
        { name: 'MongoDB', level: 75, color: '#47a248' },
        { name: 'Git', level: 80, color: '#f05032' },
        { name: 'VS Code', level: 90, color: '#007acc' },
        { name: 'Postman', level: 75, color: '#ff6c37' }
      ]
    },
    {
      title: 'Soft Skills',
      icon: '🤝',
      skills: [
        { name: 'Problem Solving', level: 85, color: '#6c5ce7' },
        { name: 'Team Collaboration', level: 90, color: '#00b894' },
        { name: 'Communication', level: 80, color: '#e17055' },
        { name: 'Agile Methodology', level: 75, color: '#0984e3' }
      ]
    }
  ];

  certifications = [
    {
      title: 'MERN Stack Development',
      issuer: 'Simleduco Solutions',
      date: '2025',
      type: 'Internship Certification',
      description: 'Comprehensive training in MongoDB, Express.js, React, and Node.js development'
    },
    {
      title: 'Machine Learning',
      issuer: 'Edustation',
      date: '2024',
      type: 'Course Completion',
      description: 'Fundamentals of machine learning algorithms and applications'
    }
  ];

  interests = [
    { name: 'Artificial Intelligence', icon: '🤖' },
    { name: 'Machine Learning', icon: '🧠' },
    { name: 'Web Development', icon: '🌐' },
    { name: 'Mobile Development', icon: '📱' },
    { name: 'Cloud Computing', icon: '☁️' },
    { name: 'Data Science', icon: '📊' }
  ];
}
