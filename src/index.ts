import { showWelcomeMessage, askForGitRepoPath, askForLlm, askForApiKey } from './cli.js'
import { validateGitRepo } from './git.js'

const run = async () => {
  showWelcomeMessage()
  const repoPath = await askForGitRepoPath()

  const isValidRepo = await validateGitRepo(repoPath)
  if (!isValidRepo) {
    process.exit(1)
  }

  const llm = await askForLlm()
  const apiKey = await askForApiKey(llm)
  // TODO: Use the repoPath to get the git commits
  // TODO: Save the API key and use it to generate release notes
}

run()
