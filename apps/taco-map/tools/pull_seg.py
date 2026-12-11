import fsspec,pyarrow.parquet as pq,json,pyarrow.compute as pc
import shapely.wkb as W
B=(-98.85,29.15,-98.15,29.80)
base="https://overturemaps-us-west-2.s3.amazonaws.com/"
fs=fsspec.filesystem("https",client_kwargs={"trust_env":True},block_size=2**22)
k,rgs=json.load(open("hits_seg.json"))[0]
f=pq.ParquetFile(fs.open(base+k))
print(f.schema_arrow.names)
out=[]
for rg in rgs:
    t=f.read_row_group(rg,columns=["class","subtype","names","geometry","bbox"])
    t=t.filter(pc.is_in(t["class"],value_set=__import__('pyarrow').array(["motorway","trunk","primary","secondary","tertiary"])))
    for r in t.to_pylist():
        b=r["bbox"]
        if b["xmax"]<B[0] or b["xmin"]>B[2] or b["ymax"]<B[1] or b["ymin"]>B[3]: continue
        g=W.loads(r["geometry"]).simplify(0.0002)
        out.append({"c":r["class"],"n":(r["names"] or {}).get("primary"),"g":[[round(x,4),round(y,4)] for x,y in g.coords]})
    print(rg,len(out),flush=True)
json.dump(out,open("roads_raw.json","w"))
