# Python Quest source curriculum mapping

This generated record maps the vendored rewritten curriculum to the 89-level Python Quest catalog. Every row retains its existing level ID and unit order. Learner-facing fields come from `python-quest-revised-beginner-curriculum.md`; validation IDs, rewards, progression, and deterministic input fixtures remain on their original records unless a compatibility note below says otherwise.

The source file is vendored byte-for-byte from the supplied curriculum. Run `npm run generate:curriculum` after changing it.

| Level | Source title | Mapping |
| ---: | --- | --- |
| 1 | Show Your First Text | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 2 | Read a Small Script | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 3 | Print a Number | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 4 | Add and Subtract | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 5 | Multiply and Group | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 6 | Checkpoint: Camp Supply Sign | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 7 | Give a Value a Name | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 8 | Reuse and Change a Variable | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 9 | Place One Value in Text | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 10 | Build a Message from Two Values | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 11 | Ask for Text | Source learner content with documented compatibility mapping: Example and starter use a clear name prompt; the deterministic name fixture is unchanged. |
| 12 | Checkpoint: Welcome Card | Source learner content with documented compatibility mapping: Example and starter use a clear name prompt; the deterministic name fixture is unchanged. |
| 13 | Turn Text into a Number | Source learner content with documented compatibility mapping: Example and starter use a clear numeric-token prompt; visible and hidden numeric fixtures are unchanged. |
| 14 | Ask Whether Values Match | Source learner content with documented compatibility mapping: Example and starter use a clear trail-word prompt; visible and hidden word fixtures are unchanged. |
| 15 | Compare Size and Boundaries | Source learner content with documented compatibility mapping: Example and starter use a clear age prompt; visible and hidden numeric fixtures are unchanged. |
| 16 | Choose Between Two Paths | Source learner content with documented compatibility mapping: Example and starter use a clear readiness prompt; visible and hidden answer fixtures are unchanged. |
| 17 | Choose Among Three Paths | Source learner content with documented compatibility mapping: Example and starter use a clear score prompt; visible and hidden numeric fixtures are unchanged. |
| 18 | Checkpoint: Trail Gate | Source learner content with documented compatibility mapping: Example and starter use clear name and age prompts; visible and hidden two-answer fixtures are unchanged. |
| 19 | Update a Number in Place | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 20 | Repeat While Something Is True | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 21 | Visit a Number Sequence | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 22 | Choose Where a Range Starts and Steps | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 23 | Keep a Running Total | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 24 | Checkpoint: Expedition Counter | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 25 | Make a List | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 26 | Count List Items | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 27 | Pick an Item by Position | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 28 | Add an Item | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 29 | Visit Every List Item | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 30 | Checkpoint: Supply Manifest | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 31 | Label Values in a Dictionary | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 32 | Look Up a Dictionary Value | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 33 | Change a Dictionary Value | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 34 | Visit Dictionary Keys | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 35 | Visit Dictionary Key-Value Pairs | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 36 | Checkpoint: Explorer Record | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 37 | Pack and Unpack a Tuple | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 38 | Keep Unique Values in a Set | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 39 | Ask Whether a Collection Contains a Value | Source learner content with documented compatibility mapping: Starter uses a permitted membership expression instead of the unavailable Boolean literal. |
| 40 | Use Membership with Different Collections | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 41 | Choose a Collection for the Job | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 42 | Checkpoint: Route Tags | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 43 | Define and Call a Function | Source learner content with documented compatibility mapping: Starter supplies a valid function body and an intentionally wrong output. |
| 44 | Receive a Value with a Parameter | Source learner content with documented compatibility mapping: Starter supplies a valid parameterized function body and an intentionally wrong greeting. |
| 45 | Supply Arguments to a Function | Source learner content with documented compatibility mapping: Starter removes the source's invalid no-argument call. |
| 46 | Return a Result | Source learner content with documented compatibility mapping: Starter supplies a valid return statement with an intentionally wrong result. |
| 47 | Provide a Default Argument | Source learner content with documented compatibility mapping: Starter supplies a valid default argument with an intentionally wrong default value. |
| 48 | Checkpoint: Route Analyzer | Source learner content with documented compatibility mapping: Starter defines the called function so it fails through grading rather than a runtime error. |
| 49 | Read an Error Message | Source learner content with documented compatibility mapping: The source's broken example remains intentional; starter is a safe wrong calculation. |
| 50 | Catch Division by Zero | Source learner content with documented compatibility mapping: Starter supplies a valid exception-handler body with an intentionally wrong fallback. |
| 51 | Catch Number Conversion Errors | Source learner content with documented compatibility mapping: Example, starter, validation, and reference use a named conversion value so the handler can be checked precisely. |
| 52 | Build a Safe Converter | Source learner content with documented compatibility mapping: Starter supplies a complete safe-conversion path with an intentionally wrong fallback value. |
| 53 | Stop Early for Invalid Data | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 54 | Checkpoint: Safe Score | Source learner content with documented compatibility mapping: Starter supplies a complete zero guard with an intentionally wrong fallback value. |
| 55 | Open a File Safely | Source learner content with documented compatibility mapping: Starter supplies a valid file-write body with an intentionally wrong visible result. |
| 56 | Write Text to an Open File | Source learner content with documented compatibility mapping: Starter supplies a valid file-write body with an intentionally wrong visible result. |
| 57 | Put Lines in a Text File | Source learner content with documented compatibility mapping: Starter supplies a valid file-write body while leaving the required output incomplete. |
| 58 | Read a Whole File | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 59 | Read a File One Line at a Time | Source learner content with documented compatibility mapping: Starter avoids an incomplete with-block; expected output preserves the source's doubled line endings after runner normalization. |
| 60 | Remove Line Endings with strip() | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 61 | Checkpoint: Score Log | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 62 | Import a Module | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 63 | Call math.sqrt() | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 64 | Round Up with math.ceil() | Source learner content with documented compatibility mapping: Example and reference use integer division instead of an unavailable float literal while still demonstrating ceil. |
| 65 | Reset a Random Sequence | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 66 | Choose a Random Whole Number | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 67 | Checkpoint: Expedition Planner | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 68 | Import One Tool | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 69 | Give an Imported Tool a Short Name | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 70 | Combine Module Results in a Function | Source learner content with documented compatibility mapping: Starter supplies a complete function body with an intentionally wrong result. |
| 71 | Choose a Repeatable List Item | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 72 | Checkpoint: Mission Forecast | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 73 | Define a Class | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 74 | Make an Object from a Class | Source learner content with documented compatibility mapping: Starter uses a valid class attribute instead of pass and prints an intentionally wrong result. |
| 75 | Run Setup with __init__ | Source learner content with documented compatibility mapping: Starter supplies a valid __init__ body and an intentionally wrong result. |
| 76 | Store Data on an Object | Source learner content with documented compatibility mapping: Starter supplies a valid attribute assignment with an intentionally wrong stored value. |
| 77 | Read Data from an Object | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 78 | Checkpoint: Explorer Card Class | Source learner content with documented compatibility mapping: Starter supplies a valid two-attribute class with an intentionally wrong role. |
| 79 | Give an Object a Method | Source learner content with documented compatibility mapping: Starter supplies a valid method return with an intentionally wrong result. |
| 80 | Give a Method More Information | Source learner content with documented compatibility mapping: Starter supplies a valid method return with an intentionally wrong greeting. |
| 81 | Return Data from a Method | Source learner content with documented compatibility mapping: Starter supplies a valid method return with an intentionally wrong label. |
| 82 | Change an Object's State | Source learner content with documented compatibility mapping: Starter supplies a valid state update with an intentionally wrong increment. |
| 83 | Keep Objects Independent | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 84 | Checkpoint: Quest Pack Class | Source learner content with documented compatibility mapping: Starter supplies valid method bodies with an intentionally wrong total. |
| 85 | Project: Parse Quantities | Source learner content with documented compatibility mapping: Starter supplies a valid function body with an intentionally wrong parse result. |
| 86 | Project: Build QuestPack | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 87 | Project: Load Entries | Direct source learner-content overlay; existing ID, unit, validation, rewards, fixtures, and progression remain unchanged. |
| 88 | Project: Save a Report | Source learner content with documented compatibility mapping: The existing file policy is extended to permit the source's report-writing example and reference solution. |
| 89 | Final Checkpoint: Quest Pack Tracker | Source learner content with documented compatibility mapping: The existing file policy is extended to permit the source's final report-writing example and reference solution. |

## Compatibility rules

- Compatibility mappings keep the source's learning goal but replace starter code that would otherwise be a syntax, unavailable-capability, or runtime failure. Those replacements fail through the authored checker instead.
- Level 49 intentionally remains the sole broken-example runtime display.
- Level 51 couples its named `ValueError` requirement to a targeted validator, reference solution, and starter.
- Level 59 couples its line-ending behavior to the checker, reference solution, and near-miss fixture.
- Levels 88–89 retain all existing IDs and rewards; only their existing validation policy is widened to permit their source-authored file writes.
