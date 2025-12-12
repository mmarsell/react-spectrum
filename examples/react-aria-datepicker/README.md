# React Aria DatePicker Example

This is a simple example demonstrating the DatePicker component from [React Aria Components](https://react-spectrum.adobe.com/react-aria/DatePicker.html).

## Features

- Basic DatePicker with calendar popover
- DatePicker with time selection (granularity)
- Clear button to reset selected dates
- Accessible keyboard navigation
- Customizable styling
- Dark mode support

## Getting Started

### Install dependencies

```bash
# Using yarn
yarn install

# OR using npm
npm install
```

### Run the development server

```bash
# Using yarn
yarn dev

# OR using npm
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the example.

## Learn More

- [React Aria DatePicker Documentation](https://react-spectrum.adobe.com/react-aria/DatePicker.html)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/index.html)

## What's Included

- **Basic DatePicker**: A simple date picker with calendar popup and clear button
- **DatePicker with Time**: A date picker that also allows time selection with minute granularity and clear button
- **Clear Functionality**: Uses `DatePickerStateContext` to implement a clear button following the official React Aria pattern
- **Styling**: Custom CSS with support for both light and dark themes
- **Accessibility**: Full keyboard navigation and screen reader support

## Implementation Details

### Clear Button

The clear button is implemented using React Aria's `DatePickerStateContext`, which provides access to the DatePicker's state:

```tsx
function DatePickerClearButton() {
  let state = React.useContext(DatePickerStateContext)!;
  return (
    <Button
      slot={null}
      className="clear-button"
      aria-label="Clear"
      onPress={() => state.setValue(null)}>
      ✕
    </Button>
  );
}
```

This pattern allows the clear button to interact with the DatePicker's internal state without needing to lift state management to the parent component.

### Default Values

- **Date-only picker**: Uses `today(getLocalTimeZone())` - returns just the date
- **DateTime picker**: Uses `now(getLocalTimeZone())` - returns date with current time

⚠️ **Important**: When using `granularity="minute"` (or any time granularity), you must provide a value that includes time information. Using `today()` with time granularity will cause an error.

