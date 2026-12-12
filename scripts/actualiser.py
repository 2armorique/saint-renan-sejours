#!/usr/bin/env python3
"""Relit les agendas iCal (liens dans la variable ICAL_URLS, un secret GitHub)
et régénère availability.js."""
import json, re, urllib.request, datetime, os, sys
urls = json.loads(os.environ['ICAL_URLS'])
def nights(ics):
    ics = re.sub(r'\r?\n[ \t]', '', ics); out = []
    for ev in re.findall(r'BEGIN:VEVENT(.*?)END:VEVENT', ics, re.S):
        s = re.search(r'DTSTART[^:]*:(\d{8})', ev); e = re.search(r'DTEND[^:]*:(\d{8})', ev)
        if not (s and e): continue
        d = datetime.datetime.strptime(s.group(1), '%Y%m%d').date(); end = datetime.datetime.strptime(e.group(1), '%Y%m%d').date()
        while d < end: out.append(d.isoformat()); d += datetime.timedelta(days=1)
    return out
res = {}; errors = 0
for k, lst in urls.items():
    s = set()
    for u in lst:
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
            s.update(nights(urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')))
        except Exception as ex:
            errors += 1; print('Erreur', k, type(ex).__name__)
    res[k] = sorted(s)
if errors:
    print('Agendas inaccessibles : fichier conservé'); sys.exit(0)
tz = datetime.timezone(datetime.timedelta(hours=1))
js = 'window.AVAIL_UPDATED=%s;\nwindow.AVAIL=%s;\n' % (json.dumps(datetime.datetime.now(tz).strftime('%d/%m/%Y %H:%M')), json.dumps(res))
open('availability.js', 'w').write(js); print('OK', {k: len(v) for k, v in res.items()})
