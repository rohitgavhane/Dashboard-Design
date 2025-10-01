"use client"

import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { CalendarHeartIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);

  return (
    <div className="">
        <h1 className="text-lg mb-6 font-medium">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen} >
        <PopoverTrigger asChild>
          <Button className="w-full justify-start">
            <CalendarHeartIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : "Select Date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(selectedDate) => {
              setDate(selectedDate);
              setOpen(false);
            }}
            className="rounded-lg border"
          />
        </PopoverContent>
      </Popover>

      <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" defaultChecked />
            <label
              htmlFor="item1"
              className="text-sm text-muted-foreground"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </label>
          </div>
        </Card>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
