import json,subprocess,sys,tempfile,pathlib
lessons=json.load(open('content-library/lesson-drafts.json'))['lessons']
expected={'python-names-values-and-types':'15 int\n15 str\n','python-functions-and-return-values':'15\n0\n','python-generators-and-iteration':'4\n[10, 16]\n[]\n','python-run-your-first-program':'Hello, learner!\n','python-strings-and-user-input':'Pages read: You read 5 pages.\n','python-decisions-and-comparisons':'mild\n','python-loops-and-accumulation':'12\n0\n','python-lists-tuples-and-dictionaries':'[2, 4, 6]\n[2, 4, 6, 8]\n','python-sets-and-comprehensions':"['python', 'sql']\n",'python-exceptions-and-tracebacks':'8\nEnter a whole number.\n','python-files-and-context-managers':'12\n','python-modules-and-environments':'55\n','python-classes-and-data-models':'Python 25\n','python-csv-and-json-data':'Networks, gently\n30\n','python-command-line-tools':'55\n','python-type-hints-and-readable-contracts':'3\ninvalid\n','python-iterators-and-generators':'10\n[20]\n[]\n[0, 4, 16]\n'}
expected.update({
 'python-function-arguments-and-decorators': 'Calling greet\nHello, Ada\n',
 'python-object-protocols': '2\n',
 'python-bytes-and-regular-expressions': 'True\nFalse\n',
 'python-sqlite-transactions': '25\n',
 'python-http-and-security': 'https\nexample.com\n',
 'python-concurrency-and-async': 'ready\n',
 'python-version-compatibility': f'{sys.version_info.major} {sys.version_info.minor}\n',
 'python-dates-numbers-and-randomness': '0.3\n',
 'python-logging-and-performance': 'True\n',
 'python-sorting-and-collections-toolkit': "[('Ada', 2), ('Bo', 1)]\n[('B', 1), ('A', 2), ('C', 2)]\n",
 'python-exception-chaining-and-groups': 'invalid page count\nValueError\n',
 'python-custom-context-managers': 'start\nwork\nfinish\n',
 'python-typing-protocols-and-generics': 'Python\n',
 'python-testing-mocks-and-fixtures': 'Python\n',
})
if sys.version_info >= (3, 10):
 expected['python-pattern-matching'] = '2\n'
else:
 print('SKIP python-pattern-matching: requires Python 3.10 or newer')
with tempfile.TemporaryDirectory() as d:
 root=pathlib.Path(d)
 for c in lessons:
  id=c['id']
  if id not in expected: continue
  code=next(s['code']['source'] for s in c['sections'] if s.get('code',{}).get('language')=='python')
  f=root/'example.py'; f.write_text(code)
  args=['20','35'] if id in ('python-modules-and-environments','python-command-line-tools') else []
  result=subprocess.run([sys.executable,str(f),*args],input='5\n',text=True,capture_output=True,timeout=5)
  assert result.returncode==0 and result.stdout==expected[id],(id,result.returncode,result.stdout,result.stderr)
  if id=='python-strings-and-user-input':
   bad=subprocess.run([sys.executable,str(f)],input='hello\n',text=True,capture_output=True,timeout=5)
   assert bad.returncode==0 and 'Enter a whole number.' in bad.stdout
  if args:
   bad=subprocess.run([sys.executable,str(f),'10','-1'],text=True,capture_output=True,timeout=5)
   assert bad.returncode!=0 and 'minutes must not be negative' in bad.stderr
  print('PASS',id)
 c=next(x for x in lessons if x['id']=='python-tests-and-debugging')
 f=root/'test_average.py';f.write_text(next(s['code']['source'] for s in c['sections'] if s.get('code')))
 subprocess.run([sys.executable,str(f)],cwd=root,check=True,capture_output=True,text=True,timeout=5)
 c=next(x for x in lessons if x['id']=='python-mini-project-data-summary')
 blocks=[s['code']['source'] for s in c['sections'] if 'code' in s]
 for name,code in zip(['ledger.py','fixture.json','test_ledger.py'],blocks): (root/name).write_text(code)
 got=subprocess.run([sys.executable,'ledger.py','fixture.json'],cwd=root,check=True,capture_output=True,text=True,timeout=5)
 assert got.stdout=='Java: 20 minutes\nPython: 60 minutes\nTotal: 80 minutes\n',got.stdout
 subprocess.run([sys.executable,'-m','unittest','test_ledger.py'],cwd=root,check=True,capture_output=True,text=True,timeout=5)
 (root/'invalid.json').write_text('[{"title":"Python","minutes":-1}]')
 invalid=subprocess.run([sys.executable,'ledger.py','invalid.json'],cwd=root,capture_output=True,text=True,timeout=5)
 assert invalid.returncode==2 and 'nonnegative integer' in invalid.stderr and not invalid.stdout
 print('PASS average and capstone tests')
 print('Configured examples passed on',sys.version.split()[0])
