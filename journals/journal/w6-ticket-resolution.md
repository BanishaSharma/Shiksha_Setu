# Week 6 : Restricting Student Roll Numbers to Digits

# Roll Number Input Validation

## Error:

Student accounts could be created and edited with roll numbers that are not numbers, and the value then went straight into the registry and every report:

> Roll No: `9A-01` / `IX-B` / `abc` — accepted by the registration form and stored as-is

## Relevant Context

Three entry points wrote a roll number, and each validated it differently.

The administrator's provision form already cleaned its input:

``` jsx
<input
  type="text"
  required
  inputMode="numeric"
  pattern="[0-9]{1,10}"
  maxLength={10}
  value={newStudent.rollNumber}
  onChange={(e) =>
    setNewStudent({ ...newStudent, rollNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })
  }
/>
```

The self-registration form and the administrator's edit-student dialog did not:

``` jsx
<input
  type="text"
  value={regRollNumber}
  onChange={(e) => setRegRollNumber(e.target.value)}
  placeholder="e.g. 101 (optional)"
/>
```

The API accepted anything as well, since the field only carried a length cap:

``` typescript
rollNumber: z.string().trim().max(50).optional().nullable(),
```

Only the admin schemas enforced the school's numeric format (`/^\d+$/`, at most 10 digits), so the same column could hold `101` from the admin form and `9A-01` from self-registration.

## Key Observation

Roll numbers are used as identifiers, not free text: they are sorted lexicographically in teacher class lists (`localeCompare`), printed on the student roster, matched against the class registry and copied into audit details. A non-numeric value silently breaks the ordering (`10` before `9`) and the registry match, while a value of unbounded length overflows the table column. Because only two of the three forms cleaned their input, the constraint had to live at the API boundary rather than in a single input component.

## Solution

The registration schema now accepts only digits up to the registry's limit, while still allowing the field to be omitted:

``` typescript
// School roll numbers are numeric; the field is optional, so an empty value is allowed.
rollNumber: z
  .string()
  .trim()
  .max(10, "Roll number must be at most 10 digits.")
  .regex(/^\d*$/, "Roll number must contain digits only.")
  .optional()
  .nullable(),
```

Both remaining inputs now strip everything but digits while typing and cap the length to ten, matching the admin provision form:

``` jsx
<input
  type="text"
  inputMode="numeric"
  pattern="[0-9]{1,10}"
  maxLength={10}
  title="Digits only, up to 10 digits"
  value={regRollNumber}
  onChange={(e) => setRegRollNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
  placeholder="e.g. 101 (optional)"
/>
```

**Because**

A field that is used as a sort key and a registry match must have exactly one format, and a client-side mask alone is not a rule — anything posted directly to the API bypasses it. Enforcing the digits-only rule in the zod schema makes every entry point agree, and the input masks keep the user from typing a value the API would reject.
