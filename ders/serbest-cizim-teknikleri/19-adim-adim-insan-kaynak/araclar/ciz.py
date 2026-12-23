import sys,json,numpy as np; sys.path.insert(0,"tools"); from figur import *
def sinir(ds,pad=2):
    a=np.vstack([e[1] for d in ds for e in d.e]); return a[:,0].min()-pad,a[:,1].min()-pad,a[:,0].max()+pad,a[:,1].max()+pad
def svg(d,b,s=10):
    x0,y0,x1,y1=b; o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x1-x0:.2f} {y1-y0:.2f}" width="{(x1-x0)*s:.0f}" height="{(y1-y0)*s:.0f}" stroke-linejoin="round" stroke-linecap="round">']
    for e in d.e:
        q=" ".join(f"{x-x0:.2f},{y1-y:.2f}" for x,y in e[1])
        if e[0]=="p": o.append(f'<polygon points="{q}" fill="{e[2]}" stroke="{e[4] if e[3] else "none"}" stroke-width="{e[3]}"/>')
        else: o.append(f'<polyline points="{q}" fill="none" stroke="{e[3]}" stroke-width="{e[2]}"'+(f' stroke-dasharray="{e[4]} {e[4]}"' if e[4] else "")+'/>')
    return "\n".join(o)+"</svg>"
