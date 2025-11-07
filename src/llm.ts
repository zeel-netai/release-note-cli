import { ChatOpenAI } from '@langchain/openai'
import { ChatAnthropic } from '@langchain/anthropic'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { HumanMessage } from '@langchain/core/messages'

export const generateReleaseNote = async (llm: string, apiKey: string, commitMessages: Record<string, string[]>) => {
  let chat

  switch (llm) {
    case 'OpenAI GPT-4':
      chat = new ChatOpenAI({ apiKey: apiKey, modelName: 'gpt-4' })
      break
    case 'Anthropic Claude 3':
      chat = new ChatAnthropic({ apiKey: apiKey, modelName: 'claude-3-opus-20240229' })
      break
    case 'Google Gemini':
      chat = new ChatGoogleGenerativeAI({ apiKey: apiKey, model: 'gemini-2.0-flash-exp' })
      break
    default:
      throw new Error(`Unsupported LLM: ${llm}`)
  }

  const prompt = getSystemPrompt(commitMessages)
  const response = await chat.invoke([new HumanMessage(prompt)])
  return response.content.toString()
}

export const getSystemPrompt = (commitMessages: Record<string, string[]>) => {
  return `
  Please generate a release note based on the following commit messages. The release note should follow this structure:

  TEMP_CHANGELOG_DATA = [
    {
      date: '2025-10-18', // string (date of the release)
      bugFix: [], // array of bug fix messages (strings)
      newFeatures: [], // array of new feature messages (strings)
      other: [], // array of other updates or notes (strings)
    },
  ]

  The release note should include a list of daily commit data, formatted as follows:

  {
      date: '2025-10-18', // string (date of commit)
      bugFix: [], // array of bug fix messages (strings)
      newFeatures: [], // array of new features (strings)
      other: [], // array of other updates (strings)
  }

  In this process, feel free to modify, combine, or refine the commit messages to ensure they are professionally written and categorized under the appropriate section such as "bugFix", "newFeatures", or "other".

  **Important Instructions:**
  - **Refine the commit messages**: Do not just use the original commit messages directly. They should be polished and written in a professional tone.
  - **Combine commit messages** where necessary to reduce redundancy and make the release note more concise.
  - **Categorize each message**: Ensure each commit message is placed under the appropriate category (e.g., "bugFix", "newFeatures", "other").
  - **Ensure clarity**: The final release notes should be clear and concise while accurately describing the changes.

  Commit messages: ${commitMessages}

  Where commitMessages is an array of commit objects in this format:

  commitMessages = {
    '2025-11-07': [
        'added cli tool for user to select the basic details of repo and llm model',
        'commit msg 2',
        'commit msg 3',
    ],
    '2025-11-06': [
        'commit msg 1',
        'commit msg 2',
        'commit msg 3',
    ],
    ...
  }

  Your response should include two things:
  1. An array formatted as mentioned above, with a daily summary of the commits.
  2. A well-structured markdown file summarizing the release notes. Please add appropriate emojis where relevant to make it more visually engaging.

  Your response should be structured exactly as follows not any extra text if query is successfull than response should be success: 1 and if query is not successfull than response should be success: 0 and error: error message

  // for successfull response
  {
    success: 1, 
    response: {
      commits: [
        {
          date: '2025-10-18',
          bugFix: [],
          newFeatures: [],
          other: [],
        },
      ],
      markdown: '### Release Notes - 2025-10-18\n\n- 🎉 **New Features**\n  - Added CLI tool for user to select basic details of repo and LLM model\n\n- 🐞 **Bug Fixes**\n  - [No bugs fixed today]\n\n- 📌 **Other Updates**\n  - [No other updates today]\n'
    }
  }

  // for unsuccessfull response
  {
    success: 0,
    error: 'Error message'
  }


  also consider while generating markdwon file if there is no bug fix or other improvment than that section should not shown and also genrate data date wise


  dont give me any extra text or any other text other than the response it should only return an object with success and response or success and error dont give any thing else should retun an object
`
}
