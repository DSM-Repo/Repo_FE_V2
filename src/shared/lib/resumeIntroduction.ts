export function splitIntroduction(value: string) {
  const [introTitle = '', ...introduceLines] = value.replace(/\r/g, '').split('\n')

  return {
    introduce: introduceLines.join('\n'),
    introTitle,
  }
}
