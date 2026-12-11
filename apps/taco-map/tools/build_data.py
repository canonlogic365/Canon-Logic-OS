import json,re,collections
R=json.load(open("sa_places.json"))
n=lambda r:((r['names'] or {}).get('primary') or '').strip()
def cats(r):
    t=r['taxonomy'] or {}; return [c for c in [t.get('primary')]+(t.get('alternates') or []) if c]
TACO=re.compile(r"taco|taquer|birria|lonchera|antojit|gordit|mexican|cocina|barbacoa|tamal|elote|quesa|carnitas|asada|pastor|torta|tortas|el |la |los |las |don |do[nñ]a",re.I)
PARK=re.compile(r"food (truck )?park|truck park|food truck court|food hall|truck yard",re.I)
NOTPARK=re.compile(r"parking|costco|mall|fort sam|morales|stone ridge|vicious|gorditas",re.I)
SMASHN=re.compile(r"smash(?!in|-n-| dance| society|ing)|big smash|chris madrid|church burger|diana'?s burger|last place burger|\bmighty mo'?s\b|pumpers|slam daddy|zojah",re.I)
CHAIN=re.compile(r"mcdonald|whataburger|burger king|jack in the box|wendy|sonic|carl'?s|checkers|rally|five guys|in-n-out|freddy|culver|smashburger|fuddruckers|red robin|hopdoddy|mooyah|habit|shake shack|bad daddy|wayback|krystal|white castle|steak n shake",re.I)
seen=set();out=[]
for r in R:
    nm=n(r); c=cats(r)
    if not nm or r.get('operating_status')=='permanently_closed': continue
    k=None
    if SMASHN.search(nm) and ('burger' in nm.lower() or any('burger' in x or 'restaurant' in x or 'food' in x for x in c) or re.search(r"zojah|pumpers|\bmighty mo'?s\b|chris madrid|slam daddy",nm,re.I)): k='smash'
    elif PARK.search(nm) and not NOTPARK.search(nm): k='park'
    elif 'food_truck_stand' in c or 'street_vendor' in c:
        k='taco' if (TACO.search(nm) or any('mexican' in x or 'taco' in x for x in c)) else 'truck'
    elif 'taco_restaurant' in c and r['confidence']>=0.5: k='shop'
    elif 'burger_restaurant' in c and not CHAIN.search(nm) and r['confidence']>=0.5: k='burger'
    if not k: continue
    if k in('truck','taco') and r['confidence']<0.2: continue
    key=(nm.lower(),round(r['lat'],3),round(r['lon'],3))
    if key in seen: continue
    seen.add(key)
    a=(r['addresses'] or [{}])[0] or {}
    addr=", ".join(x for x in [a.get('freeform'),a.get('locality')] if x)
    out.append({"id":"o"+r['id'][:12],"n":nm,"k":k,"lat":round(r['lat'],5),"lon":round(r['lon'],5),"a":addr,
      "w":(r['websites'] or [None])[0],"s":(r['socials'] or [None])[0],"p":(r['phones'] or [None])[0],"cf":round(r['confidence'],2)})
print(collections.Counter(o['k'] for o in out))
print([o['n'] for o in out if o['k']=='smash'])
print([o['n'] for o in out if o['k']=='park'])
json.dump(out,open("data/places.json","w"),separators=(',',':'))
# roads
rd=json.load(open("roads_raw.json")); C={"motorway":0,"trunk":1,"primary":2,"secondary":3,"tertiary":4}
lines=[[C[x['c']]]+[int(v*1e4) for p in x['g'] for v in p] for x in rd]
json.dump(lines,open("data/roads.json","w"),separators=(',',':'))
