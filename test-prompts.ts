import prompts from 'prompts'
;(async () => {
  const response = await prompts({
    type: 'text',
    name: 'value',
    message: 'What is your name?',
  })
  console.log('Hello, ' + response.value)
})()
