# Accessibility Testing

MUIK uses automated checks as regression coverage, not as proof of full WCAG conformance.

## VoiceOver checklist

Use VoiceOver with Safari and Quick Nav as appropriate on macOS.

### Form controls

- Navigate by Tab and Shift+Tab through Button, IconButton, Checkbox, Toggle, Input, Select, and CopyButton.
- Confirm each control announces a concise name, role, value or checked state, and disabled or busy state.
- Trigger Checkbox and Toggle with Space and confirm the changed state is announced.
- Submit invalid Input and Select states and confirm the error is described and announced.
- Show and hide a password, then clear an Input; confirm the control names and state changes are announced.
- Activate CopyButton and confirm the copied status is announced without moving focus.
- Activate ThemeToggle and confirm the new action name and pressed state are understandable.

### Overlays

- Open Modal and Drawer from a trigger, then confirm the dialog name and description are announced.
- Confirm focus enters the dialog, remains contained by Tab and Shift+Tab, and returns to the trigger after closing.
- Close with Escape and by an available dismissal control. Confirm the backdrop remains non-semantic.
- Open one overlay while another flow is active and verify focus and announcement behavior remains coherent.

### Command Palette and Tabs

- Open Command Palette with Cmd+K or Ctrl+K and confirm the combobox is focused.
- Search, move through enabled options with Up and Down, and confirm the active result is announced.
- Confirm disabled commands are skipped.
- Close with Escape and verify focus returns to the opener.
- In Tabs, confirm the tablist label, selected tab, disabled tab, and associated panel.
- Move focus with arrow keys, Home, and End, then activate tabs with Enter or Space.

### Notifications

- Trigger success, warning, info, and error toasts.
- Confirm success and informational messages are announced politely and error messages are announced urgently.
- Confirm dismiss and action controls remain discoverable without stealing focus unexpectedly.

## Recordkeeping

Record browser, macOS version, VoiceOver settings, observed announcements, and any mismatch between visual and spoken state. Automated axe coverage does not replace contrast review, zoom/reflow testing, touch-target review, or assistive-technology testing.
