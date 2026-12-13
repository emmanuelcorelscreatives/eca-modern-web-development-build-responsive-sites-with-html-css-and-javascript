"""Package the unchanged downloaded practice site without Git or dependencies."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SITE = ROOT / 'project/site'


def prepare_download(destination):
    destination = Path(destination).resolve()
    if destination == ROOT or ROOT in destination.parents:
        raise ValueError('Choose a new directory outside the extracted course')
    manifest = (ROOT / 'RESOURCE-MAP.json').read_bytes()
    resources = json.loads(manifest)
    expected = {row['path']: row['sha256']
                for row in resources['supplementalIntegratedRoute']['files']
                if row['path'].startswith('project/site/')}
    if not expected or 'project/site/index.html' not in expected:
        raise ValueError('Missing course site manifest')
    paths = sorted(SITE.rglob('*'))
    if any(p.is_symlink() for p in (ROOT, SITE.parent, SITE, *paths)):
        raise ValueError('Use regular extracted site files, not symlinks')
    files = {p.relative_to(ROOT).as_posix(): p for p in paths if p.is_file()}
    if files.keys() != expected.keys():
        raise ValueError('Downloaded site members differ from the course manifest')
    contents = {name: path.read_bytes() for name, path in files.items()}
    if any(hashlib.sha256(body).hexdigest() != expected[name]
           for name, body in contents.items()):
        raise ValueError('Downloaded site bytes differ; use a fresh course extraction for this exercise')
    # Verify first, then reserve a new output directory; never overwrite a prior artifact.
    destination.mkdir(parents=True, exist_ok=False)
    archive = destination / 'site-1.1.0.zip'
    rows = []
    with zipfile.ZipFile(archive, 'x', compression=zipfile.ZIP_DEFLATED) as output:
        for name, body in sorted(contents.items()):
            relative = Path(name).relative_to('project/site').as_posix()
            output.writestr(relative, body)
            rows.append({'path': relative, 'bytes': len(body), 'sha256': expected[name]})
    with zipfile.ZipFile(archive) as saved:
        if sorted(saved.namelist()) != [row['path'] for row in rows] or any(
                hashlib.sha256(saved.read(row['path'])).hexdigest() != row['sha256']
                for row in rows):
            raise ValueError('Archive verification failed; do not use this candidate')
    record = {
        'status': 'local downloaded practice candidate; no publication or rollback verified',
        'exampleVersionLabel': '1.1.0', 'previousKnownGoodRelease': None,
        'sourceRevision': None, 'sourceSiteTree': None,
        'sourceIdentity': 'downloaded site bytes verified against the included RESOURCE-MAP.json; not Git provenance or an independent authenticity signature',
        'manifestSha256': hashlib.sha256(manifest).hexdigest(),
        'buildCommand': None, 'outputFolder': 'project/site/',
        'archive': archive.name, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(),
        'memberCount': len(rows), 'largestMemberBytes': max(row['bytes'] for row in rows),
        'files': rows,
    }
    (destination / 'artifact-record.json').write_text(json.dumps(record, indent=2) + '\n', encoding='utf-8')
    return record


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python3 prepare-download.py NEW_DIRECTORY_OUTSIDE_EXTRACTED_COURSE')
    print(json.dumps(prepare_download(sys.argv[1]), indent=2))
