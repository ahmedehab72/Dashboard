"use client";

import { useState } from "react";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col ">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full">
            <CalendarIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <div className="flex flex-col h-[350px] overflow-auto mt-6">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 p-4 bg-white dark:bg-slate-950 rounded-lg shadow mb-2 border border-gray-200 dark:border-gray-700"
          >
            <Checkbox id={`terms-${idx}`} />
            <Label htmlFor={`terms-${idx}`} className="cursor-pointer">
              {`Lorem ipsum dolor sit amet, consectetur adipisicing elit.${idx}`}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
