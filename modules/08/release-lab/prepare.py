"""Create a local candidate artifact, never a deployment. Python 3 standard library only."""
import hashlib
import json
import subprocess
import sys
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
PUBLIC_SUFFIXES = {'.html', '.css', '.mjs', '.json', '.svg'}
SITE = REPO / 'project/site'


def prepare(destination):
    destination = Path(destination).resolve()
    if destination == REPO or REPO in destination.parents:
        raise ValueError('Choose a new directory outside the repository for the artifact and notes')
    def git(*args):
        return subprocess.check_output(['git', '-C', str(REPO), *args], text=True).strip()

    # Refuse untracked files, symlinks and unexpected file types. Never package the repo.
    files = sorted(p for p in SITE.rglob('*') if p.is_file())
    names = sorted(p.relative_to(REPO).as_posix() for p in files)
    if (SITE / 'index.html' not in files or names != sorted(git('ls-files', 'project/site').splitlines())
            or any(p.is_symlink() for p in (*SITE.parents[:2], SITE, *SITE.rglob('*')))
            or any(p.suffix not in PUBLIC_SUFFIXES for p in files)):
        raise ValueError('Expected only the tracked, regular static site files')
    revision = git('rev-parse', 'HEAD')
    site_tree = git('rev-parse', f'{revision}:project/site')
    status = git('status', '--short')
    destination.mkdir(parents=True, exist_ok=False)
    archive = destination / 'site-1.1.0.zip'
    rows = []
    with zipfile.ZipFile(archive, 'x', compression=zipfile.ZIP_DEFLATED) as output:
        for path in files:
            name = path.relative_to(SITE).as_posix()
            content = path.read_bytes()
            output.writestr(name, content)
            rows.append({'path': name, 'bytes': len(content), 'sha256': hashlib.sha256(content).hexdigest()})
    with zipfile.ZipFile(archive) as saved:
        if sorted(saved.namelist()) != [row['path'] for row in rows] or any(
                hashlib.sha256(saved.read(row['path'])).hexdigest() != row['sha256'] for row in rows):
            raise ValueError('Archive verification failed; do not use as a release candidate')
    record = {
        'status': 'local candidate only; publication and rollback not verified',
        'exampleVersionLabel': '1.1.0', 'previousKnownGoodRelease': None,
        'sourceRevision': revision,
        'sourceSiteTree': site_tree,
        'workingTreeStatusAtPreparation': status,
        'buildCommand': None, 'outputFolder': 'project/site/',
        'archive': archive.name, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(),
        'memberCount': len(rows), 'largestMemberBytes': max(row['bytes'] for row in rows),
        'files': rows,
    }
    (destination / 'artifact-record.json').write_text(json.dumps(record, indent=2) + '\n')
    return record


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python3 prepare.py NEW_DIRECTORY_OUTSIDE_REPOSITORY')
    print(json.dumps(prepare(sys.argv[1]), indent=2))
