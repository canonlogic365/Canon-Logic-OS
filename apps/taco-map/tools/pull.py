import fsspec,pyarrow.parquet as pq,json,pyarrow as pa
B=(-98.85,29.15,-98.15,29.80)
base="https://overturemaps-us-west-2.s3.amazonaws.com/"
fs=fsspec.filesystem("https",client_kwargs={"trust_env":True},block_size=2**22)
hits=json.load(open("hits.json"))
f=pq.ParquetFile(fs.open(base+hits[0][0]))
print(f.schema_arrow.names)
cols=["id","bbox","names","categories","basic_category","taxonomy","confidence","addresses","websites","socials","phones","operating_status","brand"]
cols=[c for c in cols if c in f.schema_arrow.names]
t=f.read_row_groups(hits[0][1],columns=cols)
rows=[]
for r in t.to_pylist():
    b=r["bbox"]; x=(b["xmin"]+b["xmax"])/2;y=(b["ymin"]+b["ymax"])/2
    if B[0]<=x<=B[2] and B[1]<=y<=B[3]:
        r["lon"]=x;r["lat"]=y;del r["bbox"];rows.append(r)
print(len(rows))
json.dump(rows,open("sa_places.json","w"),default=str)
