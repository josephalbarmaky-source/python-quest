# OOP Castle — quest outline (65 quests)

The fourth region, and the place where Python's objects were carved out of pure stone. The
first thirty rows build one long idea: a class is a blueprint, an instance is a thing, and
`self` is how a thing talks about itself. Then the castle opens its dunder chambers, its
locked vaults (encapsulation and properties) and its bloodlines (inheritance, `super`,
polymorphism, composition). The final wing covers class-level tools, the stdlib shortcuts
(`dataclasses`, `Enum`, `ABC`), operator overloading and `__slots__`, ending with a full
object model. Everything stays in plain stdlib Python: no `try`/`except` (exceptions belong
to Async Archipelago), no async, no generators as a topic, no file I/O. Validation returns a
value or clamps a value; it does not raise.

Boss quests are at orders **10, 20, 30, 40, 50, 60 and 65** (final): `kind: "boss"`,
8–14 tests (≥ 4 hidden), ≥ 3 hints, ≥ 3 wrong answers, 150–250 XP, a `reward_item`.
Every other row is `kind: "quest"`, 6–10 tests (≥ 2 hidden), 3 hints, 3 wrong answers,
30–60 XP.

| order | working title | concepts | what it teaches / task gist |
|---|---|---|---|
| 1 | A Room with No Name | `classes` | Define `class Room: pass`, create one instance, then set `room.name = "Sunset Chamber"` and `room.torches = 4` from outside and return the object. First contact: the class is the blueprint, the instance is the thing. |
| 2 | The Blueprint Awakens | `classes`, `__init__` | Add `__init__(self, name)` that stores `self.name`; build two rooms with different names and show they are separate objects. |
| 3 | Furnishing the Chamber | `__init__`, `attributes` | `__init__(self, name, capacity, is_locked)` stores a str, an int and a bool; return `(room.name, room.capacity, room.is_locked)` with the right types. |
| 4 | Sensible Defaults | `__init__`, `default arguments` | Give `torches=0` and `locked=False` defaults so `Room("Cellar")` and `Room("Ballroom", 12, True)` both work. |
| 5 | Two Doors, Two Keys | `attributes`, `classes` | Create two instances, do `first.torches += 1`, then return both torch counts to show each object has its own state. |
| 6 | The Keeper's Ledger | `attributes` | Read and update one object's attributes: add torches, toggle `locked`, append a guest to a list attribute, and return a summary dict. |
| 7 | A Row of Servants | `classes`, `attributes` | Given a list of names, build a list of `Servant` instances in a loop and return it; objects can live in collections like anything else. |
| 8 | Mixed Company | `attributes` | Give one `Traveller` attributes of many types (str, int, float, bool, list) and return a dict mapping each attribute name to its type name. |
| 9 | Object, Meet Function | `classes`, `functions` | Write a `make_room(name, capacity=4)` factory and a `describe(room)` helper that reads the object's attributes and returns a sentence; use both together. |
| 10 | **BOSS: The Hollow Herald** | `classes`, `__init__`, `attributes`, `default arguments` | The Herald hands every guest the same blank mask. Build `Guest(name, rank="commoner", seats=1)`, create a banquet roster from rows of data, and return `{"guests": [...], "total_seats": n, "vip": [...]}`. |
| 11 | The First Gesture | `methods` | Add `greet(self)` returning `f"Welcome, {self.name}."`; call it on two instances. |
| 12 | This Is Me | `methods`, `attributes` | Show what `self` means: `visit(self)` increments `self.visits`, and two instances keep independent counts. |
| 13 | The Tally Counter | `methods` | `Counter` with a `value` attribute plus `tick()` and `reset()` methods; tick three times, reset, tick once and return 1. |
| 14 | Helpers Calling Helpers | `methods` | `full_name(self)` calls `self.clean(self.first)` and `self.clean(self.last)`; `clean` strips and title-cases. Methods cooperate through `self`. |
| 15 | Return, Don't Announce | `methods`, `return` | Fix a method that prints its result so it returns the result instead; tests check the value and that nothing was printed. |
| 16 | The Potion Brewer | `methods` | `Brewer` holds `self.ingredients = []`; `add(name)` appends and `brew()` returns `{"potion": "-".join(...), "count": len(...)}`; state changes across calls. |
| 17 | The Guarded Vault | `methods` | `deposit(amount)` returns `False` for zero or negative amounts and leaves the balance alone; otherwise it adds and returns `True`. Validation without exceptions. |
| 18 | The Chain of Command | `methods` | Fluent builder: `Order("soup").with_salt().with_pepper()` where each method returns `self`; finish with `describe()` returning the accumulated sentence. |
| 19 | The Busy Ledger | `methods` | `Ledger` with `add(amount)`, `total()`, `count()` and `largest()`; all four methods share the same `self.entries` list. |
| 20 | **BOSS: The Puppet Marshal** | `methods`, `attributes` | Duel simulation: `Champion(name, hp, power)` with `attack(other)`, `heal(amount)` and `is_alive()`; apply a scripted list of moves and return `{"winner": ..., "hp": ...}`. |
| 21 | The Ugly Print | `dunder methods` | `print(Sigil("moon"))` shows a meaningless `<__main__.Sigil object at 0x...>`; add `__str__` returning `"Sigil of the moon"`. |
| 22 | The Debugger's Eye | `dunder methods` | Add `__repr__` returning `Sigil('moon')`; compare `str(obj)` and `repr(obj)` and return both. |
| 23 | Two Faces, One Object | `dunder methods` | Implement both: `__str__` for players ("A moon sigil, glowing softly") and `__repr__` for developers ("Sigil(name='moon')"); return the pair. |
| 24 | Equal by Value | `dunder methods` | Without `__eq__`, two identical sigils compare unequal because they are different objects; add `__eq__` comparing `name` and test equal and unequal pairs. |
| 25 | Equality, Carefully | `dunder methods` | Make `__eq__` return `NotImplemented` (or `False`) for a non-Sigil; show `Sigil("moon") == "moon"` is `False` and comparing two different classes is safe. |
| 26 | Who Is Older? | `dunder methods` | Add `__lt__` comparing `age`; `sorted([...])` of three characters comes out youngest-first. |
| 27 | How Many, How Heavy? | `dunder methods` | `__len__` returns the number of contents and `__bool__` returns whether there are any; an empty chest is falsy, a full one is truthy. |
| 28 | Keys in the Crypt | `dunder methods` | On an immutable `Rune(name)`, implement `__eq__` and `__hash__`; two equal runes work as the same dict key and collapse to one set member. |
| 29 | The Indexed Vault | `dunder methods` | Implement `__getitem__(index)` and `__contains__(name)` over an internal list; `vault[0]` works, `"ruby" in vault` works, and an out-of-range index is the brief's edge case. |
| 30 | **BOSS: The Masked Mimic** | `dunder methods`, `sorting` | Build `Relic(name, power, charges)` with `__str__`, `__repr__`, `__eq__`, `__lt__` and `__len__`; sort relics, dedupe by equality, index the vault and return a report. |
| 31 | The Honour System | `encapsulation` | Rename `balance` to `_balance` and add `get_balance()`; explain that the underscore is a promise, not a lock, and return the value. |
| 32 | The Secret Name | `encapsulation` | Inside `Vault`, `__secret` becomes `_Vault__secret`; return `(hasattr(v, "__secret"), v._Vault__secret)` to demystify name mangling. |
| 33 | Getters and Setters | `encapsulation`, `methods` | `get_health()` and `set_health(value)` where the setter clamps to 0..100; setting 150 stores 100 and setting -5 stores 0. |
| 34 | The Magic Attribute | `properties` | First `@property`: `area` computed from `width * height`; `rect.area` takes no parentheses and updates when `width` changes. |
| 35 | A Guarded Property | `properties` | Add `@health.setter` that clamps to 0..100; `hero.health = 150` stores 100 without any exception. |
| 36 | The Derived Property | `properties` | `full_name` is built from `first` and `last`, and `is_adult` from `age`; assigning a part updates the property automatically. |
| 37 | The Glass Vault | `properties` | A property `items` returns `self._items[:]` (a copy); mutating the returned list does not change the vault, while `add(item)` does. |
| 38 | Private by Agreement | `encapsulation`, `properties` | Refactor `Account` from a public `balance` to `_balance` plus a read-only `balance` property and `deposit`/`withdraw` methods; the outside API keeps working. |
| 39 | The Castle Treasury | `encapsulation`, `properties` | `Treasury` keeps a private dict `_vaults`, exposes read-only properties `total` and `names`, and has `store(vault, amount)` and `take(vault, amount)` returning bool for bad requests. |
| 40 | **BOSS: The Gilded Gatekeeper** | `encapsulation`, `properties`, `methods` | Audit a treasury after a heist: private vaults, properties for totals, methods that clamp or refuse, and a gatekeeper who writes directly to `_vaults`; produce `{"total": ..., "vaults": ..., "alarms": [...]}`. |
| 41 | The First Heir | `inheritance` | `class Knight(Hero)` with an empty body inherits `__init__` and `greet()`; create a Knight and call both inherited pieces. |
| 42 | A Different Oath | `inheritance` | Override `greet()` in Knight with a knightly version; Hero and Knight instances answer the same call differently. |
| 43 | Honouring the Ancestors | `super` | Knight's `__init__` calls `super().__init__(name, hp)` before setting `self.oath`; check that parent and child attributes both exist. |
| 44 | Extend, Don't Replace | `super` | Override `describe()` and return `super().describe() + " Sword: yes."`; the parent's work is reused, not rewritten. |
| 45 | Three Generations | `inheritance` | `Being → Noble → Duke`: Duke inherits a method defined in Being through Noble, chains `__init__` with super, and returns `[c.__name__ for c in Duke.__mro__]`. |
| 46 | Same Command, Many Servants | `polymorphism` | `[Dog(), Cat(), Robot()]` each with `speak()`; loop and collect the sounds. No isinstance needed: duck typing cares about the method, not the family. |
| 47 | The Shapes of the Court | `polymorphism` | `Shape.area()` is overridden by Circle, Square and Rectangle; sum `shape.area()` over a mixed list without asking what each shape is. |
| 48 | Who Are You, Really? | `polymorphism`, `mro` | For a small hierarchy show `isinstance(knight, Hero)` is True while `type(knight) is Hero` is False; print `Knight.__mro__` and classify a list of objects. |
| 49 | Many Bloodlines | `inheritance`, `mro` | Mixin intro: `Singer` and `Dancer` both define `perform()`, and `Performer(Singer, Dancer)` resolves left to right. Then call each parent explicitly with `Singer.perform(self)` and `Dancer.perform(self)`. |
| 50 | **BOSS: The Disinherited Duke** | `inheritance`, `super`, `polymorphism`, `mro` | Build a staff hierarchy: `Staff` base with `Guard`, `Cook` and `Steward` subclasses; polymorphic `daily_report()` and `pay()`. The Duke falsely claims everyone's lineage; verify it with isinstance and the MRO, then assemble the payroll. |
| 51 | Has-a, Not Is-a | `composition` | `Car` holds `self.engine = Engine(...)` and `car.start()` delegates to `self.engine.start()`; the engine can be swapped for a different one at runtime. |
| 52 | Building from Parts | `composition` | `Wizard` has a `Staff` and a `Spellbook`; `cast(name)` checks the book knows the spell and returns the staff's power. A small has-a graph, not a family tree. |
| 53 | The Shield of Parts | `composition`, `inheritance` | Refactor `FlyingFish(Fish, Bird)` into `Fish` holding `self.wings = Wings()`; compare both designs by behaviour and let the brief explain why has-a is sturdier here. |
| 54 | Shared or Own? | `classes`, `attributes` | Distinguish a class attribute (`kingdom = "OOP Castle"`) from an instance attribute (`name`); a shared list class attribute surprises two instances, and moving it to `__init__` fixes it. |
| 55 | The Alternate Constructor | `classmethod` | `Parsed.from_text("12,34")` uses `cls(...)` to build an instance; repeat it on a subclass to show `cls` is the actual class, not the base. |
| 56 | The Utility Charm | `staticmethod` | `Validator.is_valid_code("OC-12")` needs neither self nor cls; call it from the class and from an instance, and explain how it differs from a classmethod. |
| 57 | Structured Records | `dataclasses` | `@dataclass class Scroll: title: str; pages: int = 1; tags: list = field(default_factory=list)`; the decorator writes `__init__`, `__repr__` and `__eq__`, and two equal scrolls compare equal. |
| 58 | The Eight Ranks | `enums` | `class Rank(Enum)` with PAGE, KNIGHT, NOBLE and REGENT; iterate members, compare by identity, read `.name` and `.value`, and look up `Rank(2)`. |
| 59 | The Unfinished Blueprint | `abc` | `class Artifact(ABC)` with `@abstractmethod def activate(self)`. The brief explains that a subclass missing it cannot be built; a concrete `Lantern` implements it, and tests inspect `Artifact.__abstractmethods__` and isinstance. |
| 60 | **BOSS: The Uninstantiable** | `abc`, `dataclasses`, `enums`, `classmethod`, `composition` | Build the castle archive: ABC `Artifact`, dataclass `Tome`, enum `Shelf`, and an `Archive` that composes them, with a `from_rows` classmethod. Report holdings per shelf and expose the abstract base's unfinished methods. |
| 61 | Adding Relics | `operator overloading` | `Gold(amount)` with `__add__` returning a new Gold and never mutating; `a + b` works and `a` is unchanged afterwards. |
| 62 | Multiply the Magic | `operator overloading` | `__mul__(self, n)` scales into a new object, `__rmul__` makes `3 * gold` work, and `__iadd__` mutates for `+=`; contrast rebinding with in-place change. |
| 63 | The Ordering of Objects | `operator overloading`, `dunder methods` | Give `Wizard` `__lt__`, `__le__`, `__eq__` and `__hash__`; then use `sorted(...)`, `max(...)` and a set containing two equal wizards. |
| 64 | Lean Machines | `slots` | `class Point: __slots__ = ("x", "y")`; instances have no `__dict__` (`hasattr(p, "__dict__")` is False) and `p.z = 1` is refused. The brief explains the AttributeError; tests check values and `__dict__` only. |
| 65 | **FINAL BOSS: The Diamond Duchess** | `classes`, `inheritance`, `composition`, `dunder methods`, `abc`, `slots` | The finale object model: an ABC `Resident`, a dataclass `Charter`, an enum `Wing`, a `Treasury` composed into the castle, a property for headcount, dunders for display and equality, and a `__slots__` guard roster. The Duchess attacks with diamond inheritance (`class Pretender(A, B)`); the MRO and isinstance audit expose her, and you return the full report dict. |

## Authoring notes
- No `try`/`except` in any solution, and no `raise` in the ordinary rows: setters clamp,
  methods return `True`/`False` (or a short reason string) for invalid input. Tests assert
  on returned values and `hasattr`, never on exceptions. Exception handling is Async
  Archipelago's lesson.
- No async, no generators as a topic, no file I/O. Loops, comprehensions, dicts and the
  rest of Variables Village and Loop Forest are assumed knowledge.
- Keep `self` honest: the classic wrong answers for this region are forgetting `self` in a
  method signature, storing a parameter instead of `self.attribute`, mutating a shared
  class-level list, and returning `None` from a method that was supposed to return a value.
- Early rows stay gentle: one class, one or two attributes, one method. From order 41 the
  briefs may ask for a small hierarchy or a composed object; boss rows are the hardest.
- Bosses test the whole preceding band, not just the last quest. The item should feel like
  the band's trophy.
- New concept tags introduced in this region: `encapsulation`, `polymorphism`, `mro`,
  `classmethod`, `staticmethod`, `dataclasses`, `enums`, `abc`, `operator overloading`,
  `slots`.
- Reward items: oc-010 `class-crown`, oc-020 `method-gauntlet`, oc-030 `dunder-grimoire`,
  oc-040 `property-pendant`, oc-050 `inheritance-key`, oc-053 `composition-shield`
  (notable non-boss), oc-060 `abstract-scepter`, oc-065 `castle-badge`.
