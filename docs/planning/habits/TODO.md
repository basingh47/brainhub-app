# Habits: to do

How it works now: [features/habits.md](../../features/habits.md)

## In progress

Nothing.

## To do

### v1

The API is built in `brainhub-web`, but not released yet. Endpoints: the hub's `docs/api/README.md`.

- [ ] **Order:** show the habits in your own order, and change it
- [ ] **Cross:** tap today: empty → ✓ → ✗ → empty. Also on the Today card, which now hides a habit with a ✗
- [ ] **Lock:** only today and yesterday can be changed: use `can_change` of each box
- [ ] **Edit:** new text in the form: new days count from today

## Completed

### v1

- [x] Habits tab: sheet for this week, old weeks (v0.2.0)
- [x] Manage habits: add, edit, delete with UNDO (v0.2.0)
- [x] "Today's habits" card on the Today tab (v0.2.0)
