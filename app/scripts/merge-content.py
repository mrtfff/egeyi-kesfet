import json, sys
base_path='src/data/content.json'
extra_path='src/data/content-extra.json'
base=json.load(open(base_path))
extra=json.load(open(extra_path))
ids={p['id'] for p in base['pois']}
valid={'faculty','library','food','green','art','sport','health','admin','myo','institute','dorm','gate'}
assert len(extra['pois'])==28, f"extra count {len(extra['pois'])}"
for p in extra['pois']:
    assert p['id'] not in ids, f"duplicate {p['id']}"
    assert p['category'] in valid, f"bad category {p['id']} {p['category']}"
    for k in ('name','story','fact'):
        assert p[k]['tr'] and p[k]['en'], f"{p['id']} missing {k}"
    assert p.get('sources'), f"{p['id']} no sources"
base['pois'].extend(extra['pois'])
json.dump(base, open(base_path,'w'), ensure_ascii=False, indent=1)
print("merged", len(base['pois']))
