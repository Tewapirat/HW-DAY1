let data = '';
process.stdin.on('data', (chunk) => data += chunk);
process.stdin.on('end', () => {
  const lines = data.trimEnd().split(/\r?\n/);

  const a = Number(lines[0]);
  const b = Number(lines[1]);

  console.log(a+b)
});
