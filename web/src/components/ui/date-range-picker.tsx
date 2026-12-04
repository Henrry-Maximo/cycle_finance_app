'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from '@phosphor-icons/react';
import { type DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Field } from '@/components/ui/field';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface DateRangerPickerProps extends React.ComponentProps<'div'> {
  date: DateRange | undefined;
  onDateChange: (date: DateRange | undefined) => void;
  disabled: boolean;
}

export function DateRangePicker({
  date,
  onDateChange,
  disabled,
}: DateRangerPickerProps) {
  const isMobile = window.innerWidth < 768;

  return (
    <Field className="mx-auto w-full md:w-60">
      {/* <FieldLabel htmlFor="date-picker-range">Date Picker Range</FieldLabel> */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date-picker-range"
            className="justify-start px-2.5 font-normal"
          >
            <CalendarIcon data-icon="inline-start" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'dd/MM/yy')} -{' '}
                  {format(date.to, 'dd/MM/yy')}
                </>
              ) : (
                format(date.from, 'dd/MM/yy')
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align={isMobile ? 'center' : 'start'}
        >
          <Calendar
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={onDateChange}
            numberOfMonths={isMobile ? 1 : 2}
            disabled={disabled}
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
}
