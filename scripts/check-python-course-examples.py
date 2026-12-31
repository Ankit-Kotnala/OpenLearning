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

# The guided course interleaves selected topic sections and course-only material.
# Each lesson gets a clean directory, but related snippets within it share fixtures.
def check_guided(chapter, root):
    slug = chapter["id"]
    course = chapter["course"]
    if sys.version_info < (3, 10) and slug in {
        "python-pattern-matching", "python-version-compatibility",
        "python-type-hints-and-readable-contracts", "python-typing-protocols-and-generics",
    }:
        print("SKIP", slug, "requires Python 3.10 or newer")
        return 0
    directory = root / slug
    directory.mkdir()
    topic = {section["heading"]: section for section in chapter["sections"]}
    sections = [topic[entry] if isinstance(entry, str) else entry for entry in course["sections"]]
    exercise = course["exercise"]
    examples = [s["code"] for s in sections if "code" in s]
    examples.append({"language": "python", "label": "solution", "source": exercise["solution"],
                     "output": exercise["output"]})
    count = 0

    def run(*args, stdin=""):
        return subprocess.run([sys.executable, *args], input=stdin, text=True, timeout=15,
                              capture_output=True, cwd=directory)

    for example in examples:
        label = example["label"]
        name = label.split(" · ")[0]
        if example["language"] == "json":
            (directory / "sessions.json").write_text(example["source"], encoding="utf-8")
            continue
        if example["language"] != "python":
            continue
        if sys.version_info < (3, 10) and "strict=True" in example["source"] and "zip(" in example["source"]:
            continue
        if "Python 3.11+" in label and sys.version_info < (3, 11):
            continue
        # Use filenames only for snippets with cross-file dependencies or CLI fixtures.
        file = name if name in {
            "reading_math.py", "total.py", "ledger.py", "broken.py", "src/reading_ledger/cli.py",
            "test_average.py", "test_ledger.py", "test_command.py", "test_regression.py", "test_fixture.py",
        } else "example.py"
        args = []
        stdin = ""
        if label == "solution":
            file = "solution.py"
            if slug == "python-strings-and-user-input":
                stdin = "Data   Tools\n7\n"
            elif slug == "python-decisions-and-comparisons":
                stdin = "80\n"
            elif slug == "python-command-line-tools":
                args = ["10", "20", "35", "--minimum", "20"]
            elif slug == "python-mini-project-data-summary":
                args = ["sessions.json", "--minimum", "25"]
        elif slug == "python-strings-and-user-input":
            stdin = "5\n"
        elif file == "ledger.py":
            args = ["sessions.json"]
        elif file in ("total.py", "src/reading_ledger/cli.py"):
            args = ["20", "35"]
        if file == "src/reading_ledger/cli.py":
            # The offline source check uses the same import layout as an installed wheel.
            file = "reading_ledger/cli.py"
            (directory / "reading_ledger").mkdir()
            (directory / "reading_ledger/__init__.py").touch()
        (directory / file).write_text(example["source"], encoding="utf-8")
        result = run(file, *args, stdin=stdin)
        detail = (slug, label, result.returncode, result.stdout, result.stderr)
        count += 1
        if file == "broken.py":
            assert result.returncode != 0 and "ValueError" in result.stderr and "five" in result.stderr, detail
            continue
        assert result.returncode == 0, detail
        if file.startswith("test_"):
            assert "Ran " in result.stderr and "OK" in result.stderr, detail
        elif "output" in example:
            assert result.stdout.rstrip("\n") == example["output"], (detail, example["output"])
        else:
            assert slug == "python-version-compatibility" and result.stdout == expected[slug], detail

    if slug == "python-command-line-tools":
        for args in [["-1"], ["10", "--minimum", "-1"], ["bad"], []]:
            result = run("solution.py", *args)
            assert result.returncode == 2 and result.stderr and not result.stdout, args
    if slug == "python-mini-project-data-summary":
        for threshold, output in [(30, "Python: 35 minutes\nTotal: 35 minutes\n"),
                                  (36, "No sessions.\nTotal: 0 minutes\n")]:
            result = run("solution.py", "sessions.json", "--minimum", str(threshold))
            assert result.returncode == 0 and result.stdout == output, result
        invalid = [
            b'{', b'{}', b'\xff', b'[{"title":"A","minutes":1,"minutes":2}]',
            b'[{"title":"A","minutes":NaN}]', b'[{"title":"A","minutes":1441}]',
            b'[{"title":"A","minutes":"1"}]', b'[{"title":"  ","minutes":1}]',
            b'[{"title":"A","minutes":25},{"title":"B","minutes":-1}]',
            b'[]' + b' ' * 999999,
        ]
        for data in invalid:
            (directory / "invalid.json").write_bytes(data)
            for args in [["ledger.py", "invalid.json"], ["solution.py", "invalid.json", "--minimum", "30"]]:
                result = run(*args)
                assert result.returncode == 2 and result.stderr and not result.stdout, (args, data[:80])
        for args in [["ledger.py", "missing.json"], ["solution.py", "sessions.json", "--minimum", "-1"]]:
            result = run(*args)
            assert result.returncode == 2 and not result.stdout, args
    return count


with tempfile.TemporaryDirectory() as folder:
    count = sum(check_guided(chapter, pathlib.Path(folder)) for chapter in lessons
                if chapter["courseId"] == "python")
    print(f"PASS {count} guided Python examples and solutions from the registry")
