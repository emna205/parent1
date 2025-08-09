import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface Attendance { [key: number]: boolean }
interface Day { day: number; present: boolean; singleSession: boolean; }

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent {
  parent = {
    lastName: 'Dupont',
    firstName: 'Jean',
    email: 'jean.dupont@example.com',
    phoneNumber: '0600000000'
  };

  children = [
    { id: 1, firstName: 'Marie', lastName: 'Dupont', paid: true, attendance: { 5: true, 10: true, 15: false, 20: true } as Attendance },
    { id: 2, firstName: 'Pierre', lastName: 'Dupont', paid: false, attendance: { 5: false, 10: false, 15: false, 20: false } as Attendance }
  ];

  years: number[] = [];
  months = [
    { name: 'Janvier', value: 0 }, { name: 'Février', value: 1 }, { name: 'Mars', value: 2 }, { name: 'Avril', value: 3 },
    { name: 'Mai', value: 4 }, { name: 'Juin', value: 5 }, { name: 'Juillet', value: 6 }, { name: 'Août', value: 7 },
    { name: 'Septembre', value: 8 }, { name: 'Octobre', value: 9 }, { name: 'Novembre', value: 10 }, { name: 'Décembre', value: 11 }
  ];

  selectedYear = new Date().getFullYear();
  selectedMonth = new Date().getMonth();
  calendarDays: { [key: number]: Day[][] } = {};

  constructor(private router: Router) {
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
      week.push({ day: 0, present: false, singleSession: false });
    }

    for (let d = 1; d <= nb; d++) {
      let baseDay: Day = { day: d, present: false, singleSession: false };

      if ([5, 10, 15, 20].includes(d)) {
        baseDay.present = !!child.attendance[d];
        const w = Math.floor((start + d - 1) / 7);
        const count = [5, 10, 15, 20].filter(x => Math.floor((start + x - 1) / 7) === w && x <= nb).length;
        baseDay.singleSession = (count === 1);
      }

      week.push(baseDay);

      if (week.length === 7) {
        cal.push(week);
        week = [];
      }
    }

    if (week.length > 0) {
      while (week.length < 7) {
        week.push({ day: 0, present: false, singleSession: false });
      }
      cal.push(week);
    }

    this.calendarDays[childId] = cal;
  }

  getCalendarDays(id: number) {
    return this.calendarDays[id] || [];
  }

  logout() {
    this.router.navigate(['/login']);
  }
}