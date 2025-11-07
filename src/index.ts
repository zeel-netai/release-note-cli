import { showWelcomeMessage, askForGitRepoPath, askForSinceDate } from './cli.js'
import { validateGitRepo, getCommitsSince } from './git.js'
import chalk from 'chalk'

const run = async () => {
  showWelcomeMessage()
  const repoPath = await askForGitRepoPath()

  const isValidRepo = await validateGitRepo(repoPath)
  if (!isValidRepo) {
    process.exit(1)
  }

  const sinceDate = await askForSinceDate()
  const commitCount = await getCommitsSince(repoPath, sinceDate)

  console.log(chalk.green(`Found ${commitCount} commits in '${repoPath}' since ${sinceDate.toLocaleDateString()}.`))
}

run()
