// Illustrative test pseudocode only; there is no example app to run it against.

// covers: tasks.complete
// task = addTask("Buy milk")
// markComplete(task)
// expect task not in Active
// expect task in Completed

// covers: tasks.after-complete
// addTask("Buy milk"); addTask("Call Sam")
// markComplete("Buy milk")
// expect screen is Active list
// expect Active list == ["Call Sam"]

// covers: tasks.keep-completed
// task = addCompletedTask("Buy milk", completedAt: 90 days ago)
// runAllBackgroundJobs()
// expect task in Completed

// covers: tasks.reopen
// task = addCompletedTask("Buy milk")
// reopen(task)
// expect task not in Completed
// expect task in Active

// covers: tasks.reopen-position
// addTask("Call Sam"); addTask("Pay rent")
// task = addCompletedTask("Buy milk")
// reopen(task)
// expect first(Active) == task

// covers: tasks.delete
// task = addCompletedTask("Buy milk")
// deleteTask(task)
// expect task not in Active
// expect task not in Completed
