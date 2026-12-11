import fsspec,pyarrow.parquet as pq,re,subprocess,json,sys
B=(-98.85,29.15,-98.15,29.80)
base="https://overturemaps-us-west-2.s3.amazonaws.com/"
xml=subprocess.run(["curl","-s",base+"?list-type=2&prefix=release/2026-11-18.0/theme=places/type=place/"],capture_output=True,text=True).stdout
keys=re.findall(r"<Key>([^<]*\.parquet)</Key>",xml)
fs=fsspec.filesystem("https",client_kwargs={"trust_env":True},block_size=2**20)
hits=[]
for k in keys:
    f=pq.ParquetFile(fs.open(base+k))
    md=f.metadata; names=[md.schema.column(i).path for i in range(md.num_columns)]
    ix={n:names.index(n) for n in ["bbox.xmin","bbox.xmax","bbox.ymin","bbox.ymax"]}
    rgs=[]
    for r in range(md.num_row_groups):
        g=md.row_group(r); s=lambda n:g.column(ix[n]).statistics
        if s("bbox.xmin").min<=B[2] and s("bbox.xmax").max>=B[0] and s("bbox.ymin").min<=B[3] and s("bbox.ymax").max>=B[1]: rgs.append(r)
    print(k[-40:],md.num_row_groups,rgs,flush=True)
    if rgs: hits.append((k,rgs))
json.dump(hits,open("hits.json","w"))
