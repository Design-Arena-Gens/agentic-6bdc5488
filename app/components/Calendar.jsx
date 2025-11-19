"use client";
import {useMemo, useState} from 'react';
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  format,
} from 'date-fns';
import { es } from 'date-fns/locale';

function generateMonthGrid(activeDate){
  const monthStart = startOfMonth(activeDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = [];
  let day = startDate;
  while (day <= endDate){
    days.push(day);
    day = addDays(day, 1);
  }
  return { days };
}

export default function Calendar({selectedDate, onSelectDate}){
  const [current, setCurrent] = useState(new Date());

  const { days } = useMemo(()=>generateMonthGrid(current), [current]);

  return (
    <div className="calendar">
      <div className="calendarHeader">
        <button className="navBtn" onClick={()=>setCurrent(subMonths(current,1))}>?</button>
        <div className="month">{format(current, 'LLLL yyyy', { locale: es })}</div>
        <button className="navBtn" onClick={()=>setCurrent(addMonths(current,1))}>?</button>
      </div>
      <div className="weekdays">
        {['Lun','Mar','Mi?','Jue','Vie','S?b','Dom'].map((d)=> (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="days">
        {days.map((day)=>{
          const inMonth = isSameMonth(day, current);
          const isToday = isSameDay(day, new Date());
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const className = [
            'day',
            inMonth ? '' : 'out',
            isToday ? 'today' : '',
            isSelected ? 'selected' : ''
          ].join(' ').trim();
          return (
            <button
              key={day.toISOString()}
              className={className}
              onClick={()=> inMonth && onSelectDate(day)}
            >
              {format(day, 'd', { locale: es })}
            </button>
          );
        })}
      </div>
    </div>
  );
}
