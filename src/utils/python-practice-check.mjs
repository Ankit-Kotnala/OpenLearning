/** Check only that a stored title and page count appear together in output. */
export function bookOutputMatches(values, output) {
  if (!Array.isArray(values) || typeof output !== 'string' || !output.trim()) return false;
  const titles = values.filter(value => typeof value === 'string' && value.trim().length > 0);
  const counts = values.filter(value => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0);
  return titles.some(title => counts.some(count => output.split(/\r?\n/).some(line => {
    const countPattern = new RegExp(`(^|[^\\d.\\-])${count}(?![\\d.])`, 'g');
    for (const match of line.matchAll(countPattern)) {
      const countStart = match.index + match[1].length;
      let titleStart = line.indexOf(title);
      while (titleStart !== -1) {
        if (titleStart + title.length <= countStart || titleStart >= countStart + String(count).length) return true;
        titleStart = line.indexOf(title, titleStart + 1);
      }
    }
    return false;
  })));
}
