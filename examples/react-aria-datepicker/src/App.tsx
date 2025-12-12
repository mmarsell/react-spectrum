import React from 'react';
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DatePicker,
  DatePickerStateContext,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Label,
  Popover
} from 'react-aria-components';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { today, now, getLocalTimeZone } from '@internationalized/date';
import './App.css';

function DatePickerClearButton() {
  let state = React.useContext(DatePickerStateContext)!;
  return (
    <Button
      // Don't inherit default Button behavior from DatePicker.
      slot={null}
      className="clear-button"
      aria-label="Clear"
      onPress={() => state.setValue(null)}>
      ✕
    </Button>
  );
}

function App() {
  return (
    <div className="app-container">
      <h1>React Aria DatePicker Example</h1>
      
      <div className="datepicker-section">
        <h2>Basic DatePicker with Clear Button</h2>
        <DatePicker defaultValue={today(getLocalTimeZone())}>
          <Label>Date</Label>
          <Group>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerClearButton />
            <Button>
              <ChevronDown size={20} />
            </Button>
          </Group>
          <Popover>
            <Dialog>
              <Calendar>
                <header>
                  <Button slot="previous">
                    <ChevronLeft size={20} />
                  </Button>
                  <Heading />
                  <Button slot="next">
                    <ChevronRight size={20} />
                  </Button>
                </header>
                <CalendarGrid>
                  {date => <CalendarCell date={date} />}
                </CalendarGrid>
              </Calendar>
            </Dialog>
          </Popover>
        </DatePicker>
      </div>

      <div className="datepicker-section">
        <h2>DatePicker with Time and Clear Button</h2>
        <DatePicker defaultValue={now(getLocalTimeZone())} granularity="minute">
          <Label>Event Date and Time</Label>
          <Group>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerClearButton />
            <Button>
              <ChevronDown size={20} />
            </Button>
          </Group>
          <Popover>
            <Dialog>
              <Calendar>
                <header>
                  <Button slot="previous">
                    <ChevronLeft size={20} />
                  </Button>
                  <Heading />
                  <Button slot="next">
                    <ChevronRight size={20} />
                  </Button>
                </header>
                <CalendarGrid>
                  {date => <CalendarCell date={date} />}
                </CalendarGrid>
              </Calendar>
            </Dialog>
          </Popover>
        </DatePicker>
      </div>

      <div className="info-section">
        <h3>Features</h3>
        <ul>
          <li>Accessible date picker with keyboard navigation</li>
          <li>Clear button to reset the selected date</li>
          <li>International calendar support</li>
          <li>Time zone aware</li>
          <li>Customizable styling</li>
          <li>Built with React Aria Components</li>
        </ul>
      </div>
    </div>
  );
}

export default App;

