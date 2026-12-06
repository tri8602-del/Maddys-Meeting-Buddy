import json, builtin as b
DROP={"workbook":["book"],"phone":["show"],"you-ears":["hear"],"highlight":["yellow"],"bigger-game":["small"],"raise-hand":["answer"]}
rows=[]
for kind,src in (("app",b.APP),("meeting",b.MEETING),("general",b.GENERAL)):
    for i,q,k,a in src:
        k=[x for x in k if x not in DROP.get(i,[])]
        rows.append({"id":i,"kind":kind,"q":q,"keys":k,"a":a})
out="""/* ASK BRUTUS built-in banks: always on, offline, the same every week (not lesson material).
   GENERATED from tools/ask-brutus/builtin.py — edit there and run: python3 tools/ask-brutus/gen.py, or edit carefully here.
   kind: app = how to use the app (button names as on screen), meeting = meeting behavior & needs,
   general = everyday kid curiosity. Answers starting with @ (or containing @word) are filled in live
   by ask-brutus.js: @progress (where we are / how much longer), @parttitle, @time, @today, @math. */
self.ASK_BRUTUS_BUILTIN = """+json.dumps(rows,ensure_ascii=False,indent=0)+";\n"
open(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","..","ask-brutus-builtin.js"),"w").write(out)
print(len(rows))
