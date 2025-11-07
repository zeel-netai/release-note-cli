import { showWelcomeMessage, askForGitRepoPath, askForSinceDate, askForLlm, askForApiKey } from './cli.js'
import { validateGitRepo, getCommitMessagesSince } from './git.js'
import { generateReleaseNote } from './llm.js'
import chalk from 'chalk'
import fs from 'fs'
import path from 'path'

const run = async () => {
  showWelcomeMessage()
  const repoPath = await askForGitRepoPath()

  const isValidRepo = await validateGitRepo(repoPath)
  if (!isValidRepo) {
    process.exit(1)
  }

  const sinceDate = await askForSinceDate()
  const commitMessages = await getCommitMessagesSince(repoPath, sinceDate)
  const commitCount = Object.values(commitMessages).reduce((a, b) => a + b.length, 0)

  if (commitCount === 0) {
    console.log(chalk.yellow('No commits found since the specified date.'))
    process.exit(0)
  }

  console.log(chalk.green(`Found ${commitCount} commits in '${repoPath}' since ${sinceDate.toLocaleDateString()}.`))

  const llm = await askForLlm()
  const apiKey = await askForApiKey(llm)
  try {
    console.log('Generating release note...')
    const releaseNote = await generateReleaseNote(llm, apiKey, commitMessages)
    onSuccess(releaseNote)
  } catch (error) {
    console.error(chalk.red(`Error generating release note: ${error}`))
  }
}

function onSuccess(rawResponse: string) {
  // Remove the surrounding code block formatting (backticks and language identifier)
  const jsonString = rawResponse.replace(/^```json\s*|\s*```$/g, '').trim()
  const response = JSON.parse(jsonString)

  if (response.success === 1) {
    const commits = response.response.commits || []
    const markdown = response.response.markdown || ''

    const resultFolder = path.join(process.cwd(), 'result')
    if (!fs.existsSync(resultFolder)) fs.mkdirSync(resultFolder)
    fs.writeFileSync(path.join(resultFolder, 'commits.json'), JSON.stringify(commits, null, 2))
    fs.writeFileSync(path.join(resultFolder, 'release-note.md'), markdown)

    console.log(chalk.green('Release note generated successfully!'))
  } else {
    console.log(chalk.red(response.error))
    process.exit(1)
  }
}

run()
