# The Last Curb

An early, browser-based concept for exploring how a limited repair budget might complete priority trips. All example routes, barriers, priorities and costs are fictional. It does not assess accessibility or legal compliance.

## Run

Open `index.html` in a modern browser. No installation or account is required. Adjust the budget to compare an individual-priority baseline with an exhaustive search over repair combinations. Add, edit, and remove barriers and routes in the scenario editor; changes are saved locally in your browser. Routes without any selected barriers are excluded from the comparison. The prototype limits scenarios to 15 barriers.

Run checks with `node test.js`.

## Model

A route is complete only when all its listed barriers are selected. Plan A greedily selects affordable barriers by individual priority. Plan B maximizes the sum of route priority points, then the number of completed routes, and then minimizes cost. This small demonstration uses five barriers and enumerates all combinations; it is not suitable for large datasets as written. Costs and priorities are assumptions, not actual estimates.

## Next steps

Validate the problem and priorities with people who use the routes and facilities staff; collect measurements with appropriate permission; add editable data and explore sensor integration. AI-assisted data entry is a possible future feature, not part of this prototype.

See [FIVE_DAY_PLAN.md](FIVE_DAY_PLAN.md) for the sprint and evidence requirements.
