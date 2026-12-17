# Algorithms Abyss — quest outline (80 quests)

The final region, and the one the whole journey was walking toward. By now you know
the language: classes, exceptions, generators and async are all in your pack. This
region spends them on the real question — how do you solve a problem *well*? The path
starts with counting operations and reasoning about growth, then descends through
searching, sorting, the classic structures, graphs and dynamic programming, and ends
with greedy choices, backtracking and whatever is waiting at the bottom.

No network, no timing tricks: complexity is taught by counting operations and comparing
growth, never by racing a stopwatch. The standard library is a fair companion where it
clarifies an idea (`heapq`, `bisect`, `collections`, `itertools`), but build the thing by
hand first, then see what the toolbox saves you.

Boss quests are at orders **10, 20, 30, 40, 50, 60, 70 and 80** (order 80 is the FINAL
boss): `kind: "boss"`, 8–14 tests (≥ 4 hidden), ≥ 3 hints, ≥ 3 wrong answers, 160–250 XP
and a `reward_item` from `content/items.json`. Every other row is `kind: "quest"`, 6–10
tests (≥ 2 hidden), 3 hints, 3 wrong answers, 20–60 XP depending on difficulty. The ramp
is real: early rows are gentle warm-ups (difficulty 2–3) and late rows are genuinely
hard (difficulty 5).

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | The Step Counter | `complexity` | count how many times a single-loop body runs for n; return the count and label it O(n) |
| 2 | One Loop or Two? | `complexity`, `nested loops` | count operations for an n×n nested loop vs a single loop; return both counts |
| 3 | Drop the Constants | `complexity` | simplify `5n + 12`, `n²/2 + 3n`, `7` and `2n log n` to big-O labels |
| 4 | Ranking the Shapes | `complexity` | order O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ); match snippets to labels |
| 5 | The Cost of Memory | `complexity`, `lists` | in-place reverse vs building a copy; count the extra cells each one uses |
| 6 | The Long Walk | `searching`, `lists` | linear search for a target; return the first index or -1 |
| 7 | First Match Wins | `searching`, `functions` | search with a predicate function; return the earliest matching item |
| 8 | Counting Comparisons | `searching`, `complexity` | instrument linear search to return `(index, comparisons)`; best case 1, worst case n |
| 9 | When Order Helps | `searching`, `lists` | check whether a list is sorted, then explain why sorted data can be split in half |
| 10 | **BOSS: The Growth Hydra** | `complexity`, `searching` | classify the Hydra's many heads by growth and implement a search that survives huge inputs |
| 11 | Half the Halls | `searching`, `lists` | classic binary search on a sorted list; return the index or -1 |
| 12 | The Insertion Point | `searching` | binary search returning the index where a value would be inserted to keep order |
| 13 | Leftmost Echo | `searching` | with duplicates, return the first index of the target (or -1) |
| 14 | Rightmost Echo | `searching` | return the last index of the target; compare your answer with `bisect_right` |
| 15 | The Compass Toolbox | `searching`, `sorting` | use `bisect_left`/`bisect_right`/`insort` to keep a sorted ledger and report ranks |
| 16 | Bubbling Up | `sorting` | bubble sort in place, count swaps, stop early when a pass makes no swaps |
| 17 | Inserting in Order | `sorting` | insertion sort; return the list after each pass so the shifting is visible |
| 18 | Picking the Smallest | `sorting` | selection sort; count comparisons vs swaps and explain the difference |
| 19 | The Sorting Scales | `sorting`, `complexity` | compare the three sorts on best/worst case and stability; classify each |
| 20 | **BOSS: The Halving Sphinx** | `searching`, `sorting` | sort a riddle list, binary-search each clue, insert the missing ones in order |
| 21 | Two Sorted Rivers | `sorting`, `two pointers` | merge two sorted lists into one sorted list in linear time |
| 22 | Divide and Merge | `sorting`, `recursion` | implement merge sort; count comparisons to see the n log n shape |
| 23 | Around the Pivot | `sorting` | Lomuto partition: reorder around a pivot and return its final index |
| 24 | Quick as Thought | `sorting`, `recursion` | quicksort with a median-of-three pivot; test sorted and reverse-sorted input |
| 25 | Stable Hands | `sorting` | sort `(name, score)` pairs by score and show that ties keep their original order |
| 26 | Sort by What Matters | `sorting`, `lambdas` | key functions: strings by length then alphabetically, dicts by value, `reverse=True` |
| 27 | Two Sum, One Pass | `hash maps`, `lists` | find the two indices summing to a target in one pass with a seen dict |
| 28 | Counting Everything | `hash maps` | count frequencies, return the most common item, then redo it with `Counter` |
| 29 | Seen Before | `sets`, `lists` | find duplicates, intersect two lists, dedupe while keeping first-seen order |
| 30 | **BOSS: The Ordering Serpent** | `sorting`, `hash maps`, `sets` | group anagrams, sort each group, return the groups in sorted-key order |
| 31 | Last In, First Out | `stacks`, `classes` | implement Stack (push/pop/peek/is_empty) on a list; raise on popping empty |
| 32 | Balanced Brackets | `stacks` | match `()`, `[]` and `{}` with a stack; return False at the first mismatch |
| 33 | The Reverse Polish Scribe | `stacks` | evaluate postfix like `"3 4 + 2 *"`; handle bad tokens and division |
| 34 | The Next Taller Tower | `stacks`, `lists` | next greater element for every item with a monotonic stack |
| 35 | First in Line | `queues`, `classes` | implement Queue on `collections.deque`; FIFO enqueue/dequeue/peek |
| 36 | Both Ends Open | `queues` | deque practice: palindrome from both ends, rotate left and right n steps |
| 37 | The Waiting Room | `queues` | simulate a customer queue with service times; return who is served when |
| 38 | Round Robin | `queues` | round-robin scheduler: each process gets a time slice; return completion order |
| 39 | Undo and Redo | `stacks` | two-stack editor: apply actions, undo, redo; return the final text |
| 40 | **BOSS: The Twin Gate** | `stacks`, `queues` | mixed trial: bracket stream, postfix sum and queue simulation; one wrong order breaks it |
| 41 | Nodes and Next | `linked lists`, `classes` | define Node, build a chain from a list, convert back with `to_list` |
| 42 | Head and Tail | `linked lists` | push_front, append at the tail and pop_front; keep a length count |
| 43 | Removing Links | `linked lists` | delete the first node with a value; handle head, middle, tail and missing |
| 44 | Reverse the Chain | `linked lists` | reverse a singly linked list iteratively; return the new head |
| 45 | The Middle Marker | `linked lists`, `two pointers` | slow/fast pointers to find the middle (decide the rule for even length) |
| 46 | The Loop in the Chain | `linked lists`, `two pointers` | Floyd cycle detection; return whether a cycle exists and the meeting node |
| 47 | Two Chains, One Order | `linked lists` | merge two sorted linked lists into one sorted chain |
| 48 | Both Ways at Once | `linked lists` | doubly linked list: append, remove by value, walk forward and backward |
| 49 | From Chains to Branches | `trees`, `recursion` | binary tree Node; build from nested tuples; count nodes and leaves recursively |
| 50 | **BOSS: The Rootbound Warden** | `linked lists`, `trees` | reverse a chain, then flatten a tree into a chain; compare traversal orders |
| 51 | Three Ways to Walk | `trees`, `recursion` | preorder, inorder and postorder traversal; return each as a list |
| 52 | Level by Level | `trees`, `queues` | level-order traversal with a deque; return a list of levels |
| 53 | The Searching Root | `trees` | BST search and insert; keep the ordering property intact |
| 54 | Order from a BST | `trees` | inorder is sorted; validate a tree as a BST using min/max bounds |
| 55 | Cutting a Branch | `trees` | BST delete: leaf, one child, two children (find the successor) |
| 56 | The Heap of Things | `trees`, `heapq` | `heapq`: heapify, push/pop, return the k smallest; explain the heap property |
| 57 | First Steps into the Graph | `graphs` | build an adjacency list from edges; return BFS order from a start node |
| 58 | Depth Before Breadth | `graphs`, `recursion` | DFS both recursive and iterative; test whether a path exists between two nodes |
| 59 | Islands in the Dark | `graphs` | connected components: count grid islands and return each component's size |
| 60 | **BOSS: The Globe Keeper** | `graphs`, `queues` | shortest path through an unweighted maze with BFS; return the path, not just the distance |
| 61 | Order of Dependencies | `graphs`, `topological sort` | Kahn's algorithm on course prerequisites; return a valid order or detect a cycle |
| 62 | Cycle in the Depths | `graphs` | directed cycle detection with colours; return the cycle's nodes if one exists |
| 63 | The Weighted Road | `graphs`, `heapq` | Dijkstra with a heap on a weighted graph; return distances and one shortest path |
| 64 | Two Colours | `graphs` | bipartite check by BFS colouring; return the two sides or None |
| 65 | The Union of Lands | `graphs`, `union-find` | union-find with path compression and rank; count components while adding edges |
| 66 | Remember What You Solved | `dynamic programming`, `memoisation`, `recursion` | naive fib vs memoised fib; return the answer and the cache size |
| 67 | Bottom Up | `dynamic programming` | tabulate fib and climbing stairs; compare with the memoised version |
| 68 | The Coin Choice | `dynamic programming` | minimum coins for an amount; trace the table back to the coins used |
| 69 | The Longest Climb | `dynamic programming` | longest increasing subsequence O(n²); mention the patience-sorting O(n log n) idea |
| 70 | **BOSS: The Memory Keeper** | `dynamic programming` | min path sum in a grid solved twice, memoised and tabulated; compare the answers |
| 71 | The Backpack | `dynamic programming` | 0/1 knapsack: maximum value under capacity; trace back the chosen items |
| 72 | The Shared Thread | `dynamic programming` | longest common subsequence; return the length and one subsequence |
| 73 | One Letter at a Time | `dynamic programming` | edit distance with insert/delete/replace; return the operations too |
| 74 | Grid of Paths | `dynamic programming` | count unique paths with obstacles and minimum path sum; two small tables |
| 75 | Greedy Instincts | `greedy` | coin change greedy works for some coin systems and fails for others; find a counterexample |
| 76 | The Interval Harvest | `greedy`, `sorting` | activity selection by earliest finish; merge overlapping intervals |
| 77 | Try, Fail, Backtrack | `backtracking`, `recursion` | generate all subsets, draw the include/exclude tree, then prune a condition |
| 78 | All the Arrangements | `backtracking` | permutations with a used set; skip duplicates correctly |
| 79 | The Queens' Gambit | `backtracking` | count and return one n-queens solution; place queens column by column |
| 80 | **FINAL BOSS: The Abyss Incarnate** | everything | multi-stage finale: parse a dungeon map, find the shortest route, sort the loot, pack the best loot (knapsack) and report the run |

## Authoring notes
- Everything from the earlier regions is available: classes, exceptions, generators,
  async, decorators. But the *lesson* of every row is algorithmic; do not turn a row into
  an OOP or async tutorial just because you can.
- No network, no threads, no timing. Complexity is taught by counting operations and
  comparing growth classes; tests must never assert on elapsed time.
- Deterministic only: no unseeded randomness, no wall-clock values, no platform paths.
  Where an algorithm has a random pivot, use a fixed pivot or median-of-three instead.
- Stdlib appearances, keep them consistent with the table: `bisect` at 15 and 20,
  `heapq` at 56 and 63, `collections` (`deque`, `Counter`) at 28 and 35–38 and 52,
  `itertools` may help at 77–78 but a hand-written recursion is the lesson there.
- Pin down mutation: say in the brief whether a list is sorted in place or returned
  sorted, and make the tests check that contract (including "the input is unchanged").
- Every algorithm quest needs edge cases in its hidden tests: empty input, one element,
  duplicates, already sorted, reverse sorted, and a target that is absent.
- Keep recursive inputs small enough for the default recursion limit, or write the
  iterative version. Merge sort depth is fine; quicksort needs a good pivot on sorted
  input; graph DFS on a 1000-node chain should be iterative or explicitly bounded.
- Brute-force cross-checks are encouraged: for small inputs, compare the fast solution
  against an exhaustive one in the tests.
- Bosses test the whole preceding band, not just the last row, and each names its
  villain. The final boss (order 80) ties the region's villains together and is the
  hardest quest in the game.
- Reward items: ab-010 `big-o-eye`, ab-020 `binary-search-lens`, ab-030 `sort-sigil`,
  ab-035 `queue-quartz` (the notable non-boss reward, on the deque quest), ab-040
  `stack-stone`, ab-050 `tree-root`, ab-060 `graph-globe`, ab-070 `dp-tablet`,
  ab-080 `abyss-badge` (final boss, 250 XP).
- Curriculum order is strict: a row may only use ideas introduced in earlier rows. The
  abyss is a descent, and nobody should meet Dijkstra before BFS.
- Orders 1-5 are already written by hand as region exemplars (`ab-001`..`ab-005`).
  Authoring waves start at order 6; do not renumber or rewrite the exemplars.
