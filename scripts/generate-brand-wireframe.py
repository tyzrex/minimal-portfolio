from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
import math
import json
from pathlib import Path

font=TTFont('src/fonts/averta/id-averta-3.woff')
glyphs=font.getGlyphSet();cmap=font.getBestCmap()
class Flatten(BasePen):
 def __init__(self, glyphSet):
  super().__init__(glyphSet);self.contours=[];self.current=[]
 def _moveTo(self,p): self.current=[p]
 def _lineTo(self,p): self.current.append(p)
 def _curveToOne(self,p1,p2,p3):
  p0=self.current[-1]
  for i in range(1,13):
   t=i/12;u=1-t
   self.current.append(tuple(u**3*p0[k]+3*u*u*t*p1[k]+3*u*t*t*p2[k]+t**3*p3[k] for k in [0,1]))
 def _qCurveToOne(self,p1,p2):
  p0=self.current[-1]
  for i in range(1,13):
   t=i/12;u=1-t
   self.current.append(tuple(u*u*p0[k]+2*u*t*p1[k]+t*t*p2[k] for k in [0,1]))
 def _closePath(self):
  if self.current:
   self.current.append(self.current[0]);self.contours.append(self.current);self.current=[]
 def _endPath(self): self._closePath()

contours=[];offset=0
for letter in 'sb.':
 pen=Flatten(glyphs);name=cmap[ord(letter)];glyphs[name].draw(pen)
 for contour in pen.contours: contours.append([(x+offset,y) for x,y in contour])
 offset+=font['hmtx'][name][0]
xs=[x for c in contours for x,y in c];ys=[y for c in contours for x,y in c]
x0,x1=min(xs),max(xs);y0,y1=min(ys),max(ys);scale=470/(x1-x0)
contours=[ [((x-(x0+x1)/2)*scale,((y0+y1)/2-y)*scale) for x,y in c] for c in contours ]
# A perspective extrusion of the portfolio's own font outlines.
yaw=math.radians(-27);pitch=math.radians(16);roll=math.radians(-10)
def project(p,z):
 x,y=p
 x,z=x*math.cos(yaw)+z*math.sin(yaw),-x*math.sin(yaw)+z*math.cos(yaw)
 y,z=y*math.cos(pitch)-z*math.sin(pitch),y*math.sin(pitch)+z*math.cos(pitch)
 x,y=x*math.cos(roll)-y*math.sin(roll),x*math.sin(roll)+y*math.cos(roll)
 f=1200/(1200+z)
 return (320+x*f,240+y*f)
def segment(a,b,z=-40):
 a=project(a,z);b=project(b,z)
 return f'M{a[0]:.2f},{a[1]:.2f}L{b[0]:.2f},{b[1]:.2f}'
def outlines(z):
 result=[]
 for c in contours:
  pts=[project(p,z) for p in c]
  result.append('M'+'L'.join(f'{x:.2f},{y:.2f}' for x,y in pts)+'Z')
 return ''.join(result)
def hatch_segments(slope=0,spacing=14):
 result=[]
 # Intersect equally spaced lines with every contour, including counters.
 values=[y-slope*x for c in contours for x,y in c]
 for k in range(math.floor(min(values)/spacing),math.ceil(max(values)/spacing)+1):
  t=k*spacing;hits=[]
  for c in contours:
   for a,b in zip(c,c[1:]):
    va=a[1]-slope*a[0];vb=b[1]-slope*b[0]
    if (va<=t<vb) or (vb<=t<va):
     q=(t-va)/(vb-va);hits.append((a[0]+q*(b[0]-a[0]),a[1]+q*(b[1]-a[1])))
  hits.sort()
  for a,b in zip(hits[0::2],hits[1::2]): result.append((a,b))
 return result
def hatch(slope=0,spacing=14):
 return ''.join(segment(a,b) for a,b in hatch_segments(slope,spacing))
edges=[]
for c in contours:
 for p in c[::3]:
  a=project(p,-40);b=project(p,40)
  edges.append(f'M{a[0]:.2f},{a[1]:.2f}L{b[0]:.2f},{b[1]:.2f}')
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<title>Extruded wireframe sb. monogram</title>
<desc>Original wireframe lettering based on the Averta bold font used in Sulav Baral’s portfolio.</desc>
<g stroke="#d5211b" stroke-linecap="round" stroke-linejoin="round">
<path d="{outlines(40)}" stroke-width="0.9" opacity=".35"/>
<path d="{outlines(0)}{outlines(20)}{outlines(-20)}" stroke-width=".45" opacity=".18"/>
<path d="{''.join(edges)}" stroke-width=".65" opacity=".4"/>
<path d="{hatch(0,13)}{hatch(1,19)}" stroke-width=".55" opacity=".4"/>
<path d="{outlines(-40)}" stroke-width="1.4" opacity=".85"/>
</g>
</svg>'''
Path('public/brand/sb-wireframe.svg').write_text(svg)
print('Created original sb. wireframe:',len(svg),'bytes')

geometry = {
 "contours": [[[round(x, 3), round(y, 3)] for x,y in contour] for contour in contours],
 "hatching": [[list(a),list(b)] for a,b in hatch_segments(0,7) + hatch_segments(1,10)],
 "dotIndex": len(contours)-1,
}
Path('src/content/brand-geometry.json').write_text(json.dumps(geometry,separators=(',',':'))+'\n')
