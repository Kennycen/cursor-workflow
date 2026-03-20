#!/usr/bin/env node
/**
 * install-apply.js
 *
 * Copies this Cursor profile template into a target project folder.
 *
 * Default behavior:
 * - Copies `.cursor/`, `agents/`, `AGENTS.md`, and `.cursorignore`
 * - Copies `.gitignore` only if the target does not already have one
 * - Never overwrites existing files unless `--overwrite` is provided
 *
 * Usage:
 *   node scripts/install-apply.js --target .
 *   node scripts/install-apply.js --overwrite
 */

const fs = require('fs/promises');
const path = require('path');

function parseArgs(argv) {
  const args = argv.slice(2);
  const opts = {
    target: process.cwd(),
    overwrite: false,
  };

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--target' && args[i + 1]) {
      opts.target = path.resolve(String(args[i + 1]));
      i++;
    } else if (a === '--overwrite') {
      opts.overwrite = true;
    } else if (a === '--help' || a === '-h') {
      // Let main handle help output
      opts.help = true;
    }
  }

  return opts;
}

async function pathExists(p) {
  try {
    await fs.stat(p);
    return true;
  } catch {
    return false;
  }
}

async function copyFileSafe(src, dest, { overwrite }) {
  if (!overwrite && (await pathExists(dest))) return;
  await fs.copyFile(src, dest);
}

async function copyDirRecursiveSafe(srcDir, destDir, { overwrite }) {
  await fs.mkdir(destDir, { recursive: true });
  const entries = await fs.readdir(srcDir, { withFileTypes: true });

  await Promise.all(
    entries.map(async (ent) => {
      const src = path.join(srcDir, ent.name);
      const dest = path.join(destDir, ent.name);

      if (ent.isDirectory()) {
        await copyDirRecursiveSafe(src, dest, { overwrite });
        return;
      }

      if (ent.isFile()) {
        await copyFileSafe(src, dest, { overwrite });
        return;
      }

      // Skip non-file entries (symlinks, sockets, etc.) to keep it deterministic.
    })
  );
}

async function copyItem({ src, dest, overwrite }) {
  const st = await fs.stat(src);

  if (st.isDirectory()) {
    await copyDirRecursiveSafe(src, dest, { overwrite });
    return;
  }

  if (st.isFile()) {
    await copyFileSafe(src, dest, { overwrite });
  }
}

async function main() {
  const opts = parseArgs(process.argv);

  if (opts.help) {
    console.log([
      'Cursor profile installer',
      '',
      'Usage:',
      '  node scripts/install-apply.js --target .',
      '  node scripts/install-apply.js --overwrite',
      '',
      'Behavior:',
      '  - Copies .cursor/, agents/, AGENTS.md, .cursorignore',
      '  - Copies .gitignore only if target lacks one (unless --overwrite)',
    ].join('\n'));
    process.exit(0);
  }

  const templateRoot = path.resolve(__dirname, '..');
  const targetRoot = opts.target;

  const commonItems = [
    { src: path.join(templateRoot, '.cursor'), dest: path.join(targetRoot, '.cursor') },
    { src: path.join(templateRoot, 'agents'), dest: path.join(targetRoot, 'agents') },
    { src: path.join(templateRoot, 'AGENTS.md'), dest: path.join(targetRoot, 'AGENTS.md') },
    { src: path.join(templateRoot, '.cursorignore'), dest: path.join(targetRoot, '.cursorignore') },
  ];

  const gitignoreSrc = path.join(templateRoot, '.gitignore');
  const gitignoreDest = path.join(targetRoot, '.gitignore');
  const hasGitignore = await pathExists(gitignoreDest);

  for (const item of commonItems) {
    if (!(await pathExists(item.src))) continue; // Template should be consistent; this keeps installer robust.
    await copyItem({ src: item.src, dest: item.dest, overwrite: opts.overwrite });
  }

  if ((await pathExists(gitignoreSrc)) && (!hasGitignore || opts.overwrite)) {
    await copyFileSafe(gitignoreSrc, gitignoreDest, { overwrite: true });
  }

  console.log(`[ECC] Installed Cursor profile into: ${targetRoot}`);
  console.log('[ECC] Next: open your target project in Cursor.');
}

main().catch((err) => {
  console.error('[ECC] Installer failed:', err?.message || err);
  process.exit(1);
});

