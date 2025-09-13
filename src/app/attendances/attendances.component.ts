import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Attendance { [key: number]: boolean }
interface Day { day: number; present: boolean; singleSession: boolean; isSessionDay: boolean; }
interface Child {
  id: number;
  firstName: string;
  lastName: string;
  paid: boolean;
  attendance: Attendance;
}

@Component({
  selector: 'app-attendances',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendances.component.html',
  styleUrls: ['./attendances.component.css']
})
export class AttendancesComponent {
  children: Child[] = [
    { 
      id: 1, 
      firstName: 'Marie', 
      lastName: 'Dupont', 
      paid: true, 
      attendance: { 2: true, 9: true, 16: true, 23: true, 30: true } as Attendance // Dimanches approximatifs pour Février
    },
    { 
      id: 2, 
      firstName: 'Pierre', 
      lastName: 'Dupont', 
      paid: false, 
      attendance: { 2: false, 9: false, 16: false, 23: false, 30: false } as Attendance // Dimanches approximatifs pour Février
    }
  ];

  years: number[] = [];
  months = [
    { name: 'Janvier', value: 0 }, { name: 'Février', value: 1 }, { name: 'Mars', value: 2 }, { name: 'Avril', value: 3 },
    { name: 'Mai', value: 4 }, { name: 'Juin', value: 5 }, { name: 'Juillet', value: 6 }, { name: 'Août', value: 7 },
    { name: 'Septembre', value: 8 }, { name: 'Octobre', value: 9 }, { name: 'Novembre', value: 10 }, { name: 'Décembre', value: 11 }
  ];

  selectedYear = 2025;
  selectedMonth = 1; // Février pour tester
  calendarDays: { [key: number]: Day[][] } = {};

  constructor() {
    for (let y = 2020; y <= 2030; y++) this.years.push(y);
    this.updateCalendars();
  }

  updateCalendars() {
    this.children.forEach(c => this.updateCalendar(c.id));
  }

  updateCalendar(childId: number) {
    const child = this.children.find(c => c.id === childId);
    if (!child) return;

    const y = this.selectedYear;
    const m = this.selectedMonth;
    const nb = new Date(y, m + 1, 0).getDate();
    const fd = new Date(y, m, 1).getDay();
    const start = (fd === 0 ? 6 : fd - 1); // lundi=0

    let cal: Day[][] = [];
    let week: Day[] = [];

    for (let i = 0; i < start; i++) {
      week.push({ day: 0, present: false, singleSession: false, isSessionDay: false });
    }

    for (let d = 1; d <= nb; d++) {
      const dayOfWeek = new Date(y, m, d).getDay(); // 0=Dimanche, 1=Lundi, ..., 6=Samedi
      const isSessionDay = dayOfWeek === 0; // Dimanche seulement

      let baseDay: Day = { 
        day: d, 
        present: false, 
        singleSession: false, 
        isSessionDay: isSessionDay 
      };

      if (isSessionDay) {
        // Pour les jours de séance, vérifier la présence
        if (d in child.attendance) {
          baseDay.present = child.attendance[d];
        } else {
          baseDay.present = false; // Par défaut absent si non spécifié
        }
      } else {
        baseDay.present = false;
      }

      week.push(baseDay);

      if (week.length === 7) {
        cal.push(week);
        week = [];
      }
    }

    if (week.length > 0) {
      while (week.length < 7) {
        week.push({ day: 0, present: false, singleSession: false, isSessionDay: false });
      }
      cal.push(week);
    }

    this.calendarDays[childId] = cal;
  }

  getCalendarDays(id: number) {
    return this.calendarDays[id] || [];
  }
}