"""Regenerates the placeholder artwork. Not needed once real photos are in place."""
import math
items = [("couple-1",800,1000,"Couple"),("couple-2",900,700,"Couple"),("prewedding-1",800,1100,"Pre-wedding"),
         ("prewedding-2",900,900,"Pre-wedding"),("engagement-1",900,700,"Engagement"),("engagement-2",800,1000,"Engagement"),
         ("family-1",1000,700,"Family"),("family-2",800,900,"Family")]
pal = [("#5b0e1e","#a3182f"),("#153d2f","#2c6b52"),("#7a1025","#c2562f"),("#3d0a16","#7a1025")]
for i,(name,w,h,label) in enumerate(items):
    a,b = pal[i%4]; cx,cy = w/2,h*.43; r = min(w,h)*.27
    petals = "".join(f'<ellipse cx="{cx}" cy="{cy-r*.62:.0f}" rx="{r*.13:.0f}" ry="{r*.38:.0f}" transform="rotate({k*22.5} {cx} {cy})"/>' for k in range(16))
    open(f"public/photos/{name}.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs>
<rect width="{w}" height="{h}" fill="url(#g)"/>
<g fill="none" stroke="#e5c475" stroke-width="3"><rect x="24" y="24" width="{w-48}" height="{h-48}" opacity=".8"/><rect x="38" y="38" width="{w-76}" height="{h-76}" stroke-width="1" opacity=".6"/>
<g opacity=".55">{petals}<circle cx="{cx}" cy="{cy}" r="{r:.0f}"/><circle cx="{cx}" cy="{cy}" r="{r*.24:.0f}"/><circle cx="{cx}" cy="{cy}" r="{r*1.1:.0f}" stroke-dasharray="2 14" stroke-linecap="round" stroke-width="7"/></g></g>
<g fill="#fbf1da" text-anchor="middle" font-family="Georgia,serif"><text x="{cx}" y="{h*.79:.0f}" font-size="54">{label}</text><text x="{cx}" y="{h*.79+46:.0f}" font-size="26" opacity=".8">Your photo here</text></g>
</svg>''')
open("public/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#5b0e1e"/><g fill="none" stroke="#e5c475" stroke-width="4"><circle cx="25" cy="35" r="14"/><circle cx="40" cy="35" r="14"/></g></svg>')
