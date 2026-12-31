import { readFileSync } from 'node:fs';

// Use the same sources for the worked examples and the downloadable Maven project.
export const loanFiles = [
  'pom.xml',
  'src/main/java/library/Loans.java',
  'src/test/java/library/LoansTest.java',
].map(path => ({
  path,
  name: path.split('/').at(-1),
  source: readFileSync(`public/examples/java/loans/${path}`, 'utf8'),
}));
