"""Run with python3 -m unittest discover -s tools/memory."""
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import memory


def vectors(batch):
    # A tiny deterministic substitute for the two local Ollama models' network boundary.
    return [([0.0, 2.0] if 'journey' in s or 'voyage' in s else [1.0, 0.0])
            + [0.0] * 766 for s in batch]


class MemoryTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory(dir=Path(__file__).parent)
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.put('docs/CURRENT.md', 'A voyage starts here.')
        self.put('src/app.js', 'export const getProgress = () => true')
        self.put('docs/HISTORY.md', 'Former map')
        self.put('practice/server/app.py', 'old_loop()')
        self.db = memory.connect(self.root)
        self.addCleanup(self.db.close)
        self.embed = patch.object(memory, 'embed', side_effect=vectors)
        self.embed.start()
        self.addCleanup(self.embed.stop)

    def put(self, rel, text='private'):
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        return p

    def test_no_recovery_private_generated_or_linked_paths(self):
        for f in ('Recovery/README.md', 'src/.env.js', 'src/node_modules/a.js',
                  'practice/saves/foo.json', 'docs/private/key.md', 'src/secrets.js',
                  'src/build/file.js', 'docs/secret.md', 'src/.hidden/b.js'):
            self.put(f)
        (self.root / 'src/link.js').symlink_to(self.root / 'src/secrets.js')
        (self.root / 'src/link').symlink_to(self.root / 'Recovery')
        memory.refresh(self.db, self.root)
        rows = self.db.execute('SELECT path, scope, length(vector) FROM chunks')
        self.assertCountEqual(list(rows), [
            ('src/app.js','current',3072), ('docs/CURRENT.md','current',3072),
            ('docs/HISTORY.md','history',3072), ('practice/server/app.py','rpg',3072)])

    def test_retrieval_with_synonym_and_scope(self):
        memory.refresh(self.db, self.root)
        hits = memory.search(self.db, 'journey')
        self.assertEqual(hits[0].citation, 'docs/CURRENT.md:1-1')
        self.assertTrue(all(h.scope == 'current' for h in hits))
        for scope, question in [('rpg','old_loop'),('history','Former')]:
            hits = memory.search(self.db, question, scope)
            self.assertEqual([h.scope for h in hits], [scope])

    def test_offline_keyword_search_removes_deleted_and_changed_facts(self):
        memory.refresh(self.db, self.root)
        self.put('src/app.js','loadInventory()')
        (self.root / 'docs/CURRENT.md').unlink()
        with patch.object(memory, 'embed', side_effect=OSError('offline')):
            memory.refresh(self.db, self.root)
            self.assertEqual(memory.search(self.db, 'voyage getProgress'), [])
            self.assertIn('loadInventory', memory.search(self.db, 'loadInventory')[0].body)
        memory.refresh(self.db, self.root)
        self.assertEqual(self.db.execute('SELECT count(vector) FROM chunks').fetchone()[0], 3)

    def test_does_not_reembed_unchanged_files(self):
        memory.refresh(self.db, self.root)
        with patch.object(memory, 'embed', side_effect=AssertionError('unnecessary embedding')):
            memory.refresh(self.db, self.root)

    def test_grounded_fallback_and_context(self):
        memory.refresh(self.db, self.root)
        hits = memory.search(self.db, 'voyage')
        with patch.object(memory, 'generate', return_value='Unsupported [47]'):
            result = memory.answer('voyage', hits)
        self.assertIn('A voyage starts here.', result)
        self.assertIn('docs/CURRENT.md:1-1', result)
        self.assertNotIn('Unsupported', result)
        self.assertIn('[1]', memory.context(hits))
        self.assertIn('A voyage starts here.', memory.context(hits))

    def test_empty_citation_is_not_an_answer(self):
        memory.refresh(self.db, self.root)
        hits = memory.search(self.db, 'voyage')
        with patch.object(memory, 'generate', return_value='[1]'):
            result = memory.answer('voyage', hits)
        self.assertIn('A voyage starts here.', result)

    def test_rpg_includes_only_the_current_guide_and_implementation(self):
        self.put('practice/PLAN.md', 'An old proposal')
        self.put('practice/BRIEF.md', 'An old proposal')
        self.put('practice/README.md', 'Live instructions')
        memory.refresh(self.db, self.root)
        rows = self.db.execute("SELECT path FROM chunks WHERE scope='rpg'")
        self.assertCountEqual([p for p, in rows], ['practice/README.md','practice/server/app.py'])

    def test_sample_questions_cannot_outrank_the_answer(self):
        self.put('docs/CURRENT.md', 'Try “Where are lessons stored?” or “Which version should I edit?”')
        self.put('docs/LINEAGE.md', 'Edit lessons under `src/curriculum/v3/units/`.')
        self.put('docs/DECISIONS.md', 'The current version is in ~/Trailcraft. Edit this folder.')
        memory.refresh(self.db, self.root)
        self.assertEqual(memory.search(self.db, 'Where are lessons stored?')[0].path, 'docs/LINEAGE.md')
        self.assertEqual(memory.search(self.db, 'Which version should I edit?')[0].path, 'docs/DECISIONS.md')

    def test_direct_quantity_answer_outweighs_remaining_work(self):
        self.put('docs/CURRENT.md', 'The last 80 planned RPG quests are missing. 75 are in region 6.')
        self.put('README.md', 'The RPG has 320 quests in six regions.')
        memory.refresh(self.db, self.root)
        self.assertEqual(memory.search(self.db, 'How many quests are in the RPG?')[0].path, 'README.md')

    def test_private_exports_removed_even_if_previously_indexed(self):
        exports = [
            'src/trailcraft-saved-work.json',
            'practice/content/trailcraft-saved-work (2).json',
            'practice/content/trailcraft-saved-work-2026-03-17.JSON',
            'practice/server/other-saved-work-backup.json',
            'src/backup_saved_work_1.json',
        ]
        for path in exports:
            self.put(path, '{"private":"learner"}')
        self.put('practice/content/quest.json', '{"title": "Quest"}')
        with self.db:
            self.db.execute("INSERT INTO files VALUES (?, 'legacy')", (exports[0],))
            self.db.execute("INSERT INTO chunks(path,scope,first,last,body) VALUES (?, 'current', 1, 1, 'learner')",
                            (exports[0],))
        memory.refresh(self.db, self.root)
        indexed = {p for p, in self.db.execute('SELECT path FROM files')}
        self.assertFalse(indexed.intersection(exports), indexed)
        self.assertIn('practice/content/quest.json', indexed)
        self.assertEqual(self.db.execute("SELECT count(*) FROM words WHERE words MATCH 'learner'").fetchone()[0], 0)

    def test_start_heading_is_followed_by_actionable_instructions(self):
        self.put('docs/CURRENT.md', '## Start Trailcraft\n\nDouble-click **Start Trailcraft.command**.\n\n## Next steps')
        memory.refresh(self.db, self.root)
        q = 'How do I start Trailcraft?'
        hits = memory.search(self.db, q)
        self.assertIn('Double-click', memory.answer(q, hits[:1], extract=True))

    def test_overall_quest_count_precedes_regional_projections(self):
        self.put('practice/README.md', '# Practice\n\nThe RPG has 320 quests across six regions.')
        self.put('practice/docs/regions/island.md', '# How many quests are there in this region?\n\n60 quests.')
        self.put('practice/docs/regions/valley.md', 'There are many quests. 40 quests are planned for this region.')
        memory.refresh(self.db, self.root)
        q = 'How many quests are there?'
        hits = memory.search(self.db, q, scope='rpg')
        self.assertEqual(hits[0].path, 'practice/README.md')
        self.assertIn('320 quests', memory.answer(q, hits[:1], extract=True))

    def test_launcher_finds_homebrew_with_finder_path(self):
        import subprocess
        import shutil
        launcher = self.root / 'Ask Trailcraft.command'
        shutil.copy(memory.ROOT / launcher.name, launcher)
        self.put('tools/memory/memory.py', "import os; print(os.environ['PATH'])")
        paths = subprocess.check_output([str(launcher)], env={'PATH':'/usr/bin:/bin'}, text=True)
        self.assertIn('/opt/homebrew/bin', paths.strip().split(':'))
        self.assertIn('/usr/local/bin', paths.strip().split(':'))

    def test_renamed_progress_json_cannot_leak_into_memory(self):
        self.put('practice/content/copy.json', '{"schemaVersion":4, "curriculumVersion":3, "lessons":{}}')
        memory.refresh(self.db, self.root)
        rows = self.db.execute("SELECT path FROM files WHERE path LIKE '%.json'")
        self.assertEqual(list(rows), [])
