import pdfplumber,pypdf,json,re
F='/mnt/user-data/uploads/REHAN_OSINT_Framework_Final.pdf'
rd=pypdf.PdfReader(F)
ids=['search','news','safety','domain','network','threat','media','geo','archive','records','analysis']
cats=[];tools=[]
with pdfplumber.open(F) as p:
    for pi in range(2,9):
        links=[a.get_object()['/A']['/URI'] for a in (rd.pages[pi].get('/Annots') or [])]
        cur=None;li=0
        for l in p.pages[pi].extract_text_lines(x_tolerance=1):
            c=l['chars'][0];size=round(c['size'],1);x=l['x0']
            if size==13.0:
                n,name=l['text'].split(' ',1)
                cats.append(dict(id=ids[int(n)-1],number=n,name=name,description=''));cur=None
            elif size==8.6: cats[-1]['description']=(cats[-1]['description']+' '+l['text']).strip()
            elif size==9.2:
                left=' '.join(w['text'] for w in l_words(l)) if False else ''
                L=pdfplumber.utils.extract_text([ch for ch in l['chars'] if ch['x0']<176],x_tolerance=1).strip()
                R=pdfplumber.utils.extract_text([ch for ch in l['chars'] if ch['x0']>=176],x_tolerance=1).strip()
                bold='Bold' in c['fontname']
                if ' · ' in R and cur and not cur['_meta']:
                    cur['name']+=' '+L;cur['_meta']=R
                else:
                    if li>=len(links): print('EXTRA',pi+1,repr(L),repr(R))
                    cur=dict(name=L,description=R,category=cats[-1]['id'],_meta='',note='',url=links[li]);li+=1;tools.append(cur)
            elif size==7.8:
                t=l['text']
                if t.startswith('Note: '):cur['note']=t[6:]
                elif t=='Open official site':pass
                elif ' · ' in t and not cur['_meta']:cur['_meta']=t
                else:cur['note']+=' '+t
        assert li==len(links),(pi,li,len(links))
for t in tools:
    a,pr,lv=t.pop('_meta').split(' · ')
    t.update(access=a,pricing=pr,difficulty=lv)
    t['id']=re.sub(r'[^a-z0-9]+','-',t['name'].lower()).strip('-')
assert len(tools)==44 and len(cats)==11
assert all(sum(t['category']==c['id'] for t in tools)==4 for c in cats)
head='// Generated verbatim from REHAN_OSINT_Framework_Final.pdf (29 December 2026).\n'
open('src/data/categories.js','w').write(head+'export const categories = '+json.dumps(cats,indent=2,ensure_ascii=False)+';\n')
keys=['id','name','category','description','url','access','pricing','difficulty','note']
open('src/data/tools.js','w').write(head+'export const tools = '+json.dumps([{k:t[k] for k in keys} for t in tools],indent=2,ensure_ascii=False)+';\n')
for t in tools: print(t['name'],'|',t['access'],'|',t['pricing'],'|',t['difficulty'],'|',len(t['description']),len(t['note']))
