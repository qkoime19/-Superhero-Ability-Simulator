# Fake Admin Panel Login

Mini project with HTML, CSS and JavaScript.

## Login data

- Username: `admin`
- Password: `1234`

## What the project does

The page simulates an admin login screen. JavaScript checks the username and password when the user clicks **Login**.

If the data is correct, the page shows:

```text
ACCESS GRANTED
```

If the data is wrong, the page shows one random security message:

```text
ACCESS DENIED: BIOMETRIC FAILED
ACCESS DENIED: FIREWALL ACTIVE
ACCESS DENIED: IP TRACKED
```

After 3 wrong attempts, the system locks the form.

## JavaScript logic

- `const` is used for elements and values that do not change.
- `let failedAttempts` stores the number of wrong attempts.
- `addEventListener` reacts to form submit, password typing and keyboard events.
- `if / else` checks if the login data is correct.
- `Math.random()` chooses a random security message and a fake IP address.
- Functions like `checkLogin`, `updateAttempts` and `createFakeIpAddress` keep the code readable.

## Easy changes for defense

- Change the password in `script.js` from `1234` to another value.
- Change `maxAttempts` from `3` to another number.
- Add a new item in the `securityMessages` array.
- Change `ACCESS GRANTED` to another success message.
- Add a second user by changing the condition in `checkLogin`.
