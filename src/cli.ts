import chalk from 'chalk'
import figlet from 'figlet'
import prompts from 'prompts'

export const showWelcomeMessage = () => {
  console.log(chalk.yellow(figlet.textSync('AI Release Notes', { horizontalLayout: 'full' })))
  console.log(chalk.blue('Welcome to the AI-Powered Release Note Generator!\n'))
}

export const askForGitRepoPath = async () => {
  const response = await prompts({
    type: 'text',
    name: 'path',
    message: 'Please enter the path to your Git repository:',
    initial: process.cwd(),
  })
  return response.path
}

export const askForLlm = async () => {
  const response = await prompts({
    type: 'select',
    name: 'llm',
    message: 'Please select the LLM you want to use:',
    choices: [
      { title: 'OpenAI GPT-4', value: 'OpenAI GPT-4' },
      { title: 'Anthropic Claude 3', value: 'Anthropic Claude 3' },
      { title: 'Google Gemini', value: 'Google Gemini' },
    ],
  })
  return response.llm
}

export const askForApiKey = async (llm: string) => {
  const response = await prompts({
    type: 'password',
    name: 'apiKey',
    message: `Please enter your API key for ${llm}`,
  })
  return response.apiKey
}
