# Student Data Storage Limit Policy

## Required behaviour

When the central student-record store reaches its configured storage threshold, or a save operation is rejected because a GitHub/API limit has been reached:

1. Stop **all new central student-record writes** immediately.
2. Keep the academy website, lessons, Smart Board, MCQs, tests and other learning activities available.
3. Keep any unsynced activity in the student's browser temporarily and clearly label it **Not synced**. Do not report it as centrally saved.
4. Show the teacher/admin a visible storage warning with the last successful sync time and the reason saving paused.
5. Do not delete, truncate, silently overwrite or rotate existing student records to make room.
6. Resume central saving only after an administrator has reviewed storage, completed a backup or archive, and explicitly re-enabled syncing.
7. Retry safely using unique record IDs and idempotent writes so a retry cannot create duplicate attempts.

## Important distinction

A GitHub repository is not a database and does not expose a simple guaranteed remaining-storage quota for an application to rely on. The write service must maintain its own conservative usage estimate, monitor repository/API errors and enforce an application-defined threshold. It must fail closed (pause writes) if it cannot verify that a write is safe. GitHub's published limits and service policies may change.

## Data protection boundary

Do not store student names, email addresses, phone numbers, passwords, access tokens, or other directly identifying student information in a public repository. Use non-identifying student IDs for any public demo or public learning analytics. A public repository makes its contents readable and cloneable by anyone; describing the data as non-private does not make exposure reversible.

## User experience while saving is paused

- Students may continue studying and taking assessments.
- The UI must distinguish **Saved to central records**, **Saved on this device only**, and **Sync paused — storage limit**.
- Provide a JSON export/backup option for locally held unsynced records.
- Never claim an unsynced record is backed up or available on another device.
- Preserve the local pending queue until it is exported or successfully synchronized.

## Operational acceptance checks

- Simulate threshold reached: central writes stop; learning pages remain usable.
- Simulate GitHub rate/size rejection: writes pause and the admin is warned.
- Confirm existing records remain unchanged.
- Confirm pending local records remain available and can be exported.
- Confirm syncing resumes only after explicit admin action.
