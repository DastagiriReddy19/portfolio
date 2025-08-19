import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  education = [
    {
      institution: 'Kalasalingam Academy Of Research And Education',
      degree: 'BTech in Computer Science Engineering',
      period: '2020-2024',
      cgpa: '8.27',
      focus: 'Artificial Intelligence and Machine Learning'
    },
    {
      institution: 'Narayana Junior College',
      degree: 'Intermediate',
      period: '2018-2020',
      cgpa: '919',
      focus: 'Mathematics, Physics, Chemistry'
    },
    {
      institution: 'Vimala English Medium High School',
      degree: 'SSC',
      period: '2017-2018',
      cgpa: '565',
      focus: 'Secondary Education'
    }
  ];

  achievements = [
    'Internship certification on MERN stack from Simleduco Solutions',
    'Course completion certificate on Machine Learning from Edustation',
    'Strong foundation in algorithms and data structures',
    'Experience in Agile development practices'
  ];
}
