// The same entries drive the picker, the guide and each lesson’s handoff.
const tools = [
  {
    name: 'ChatGPT', type: 'Chat', url: 'https://chatgpt.com/',
    cost: 'Free with limits. Plus and Pro offer more usage.', plans: 'https://chatgpt.com/pricing/',
    use: 'Ask for a single HTML file. Choose Preview on a supported code block, or save the file and open it in a browser.',
    deliver: 'Return one HTML code block I can preview in ChatGPT or save locally.'
  },
  {
    name: 'Claude', type: 'Chat', url: 'https://claude.ai/',
    cost: 'Free with limits. Pro and Max offer more usage.', plans: 'https://claude.com/pricing',
    use: 'Ask for an interactive artifact. Play in the artifact panel and request edits in the same conversation.',
    deliver: 'Create a self-contained HTML artifact that I can play and download.'
  },
  {
    name: 'Gemini', type: 'Chat', url: 'https://gemini.google.com/',
    cost: 'Free tier. Google AI subscriptions raise limits.', plans: 'https://gemini.google/subscriptions/',
    use: 'Choose Canvas if available. Paste the brief, open the app preview and send your change in the chat.',
    deliver: 'Build this in Gemini Canvas with a preview and an exportable HTML file.'
  },
  {
    name: 'Grok', type: 'Chat', url: 'https://grok.com/',
    cost: 'Free with limits. SuperGrok is a paid option.', plans: 'https://x.ai/pricing',
    use: 'Start a new Grok chat. Copy the HTML from its reply into a plain text file called game.html and open it in a browser.',
    deliver: 'Return only the complete game.html in a single code block for me to save.'
  },
  {
    name: 'Mistral', type: 'Chat', url: 'https://mistral.ai/products/vibe/',
    cost: 'Free chat. Pro expands agent and coding access.', plans: 'https://mistral.ai/products/vibe/',
    use: 'Open Mistral Vibe for work, formerly Le Chat. Paste the brief and save the returned code as game.html.',
    deliver: 'Give me the complete HTML in one block and explain how to open it locally.'
  },
  {
    name: 'Codex', type: 'Coding agent', url: 'https://chatgpt.com/codex',
    cost: 'Included on Free and paid ChatGPT plans with different limits.', plans: 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan',
    use: 'Open an empty project in Codex. Paste the brief, inspect the file changes and open game.html. Ask Codex to test one rule.',
    deliver: 'Create game.html in this project. Run available checks and tell me which interactions still need manual testing.'
  },
  {
    name: 'Claude Code', type: 'Coding agent', url: 'https://claude.com/product/claude-code',
    cost: 'Use an eligible plan or billed API access.', plans: 'https://claude.com/pricing',
    use: 'Start Claude Code in a fresh folder. Review its proposed edits, open game.html and describe the first thing you want changed.',
    deliver: 'Write game.html in the current folder. Explain the state changes and show the diff after each revision.'
  },
  {
    name: 'Replit', type: 'Coding agent', url: 'https://replit.com/',
    cost: 'Starter has limited credits. Paid plans add capacity.', plans: 'https://replit.com/pricing',
    use: 'Start a new web app in Replit Agent. Paste the brief and try the result in Preview before requesting changes.',
    deliver: 'Use a single index.html and show the running app in Replit Preview.'
  },
  {
    name: 'Muse', type: 'Personal agent', url: 'https://muse.ai/',
    cost: 'Free in supported regions, with optional subscriptions. UK access is 18+.', plans: 'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/',
    use: 'Ask Meta Muse to turn your memory into playable rules. Try a Space if available. If it only returns text, play a numbered version in chat.',
    deliver: 'Try creating a playable Space. If unavailable, run a text version in chat, number the choices and track moves without revealing hidden information.'
  },
  {
    name: 'Hermes', type: 'Personal agent', url: 'https://hermes-agent.nousresearch.com/',
    cost: 'Self-hostable. Your model provider or server may charge.', plans: 'https://github.com/NousResearch/hermes-agent',
    use: 'Choose a model in Hermes Agent. Give it a fresh workspace for the game. With file tools disabled, save the HTML from its reply yourself.',
    deliver: 'Use the workspace file tool to write game.html if available. Otherwise return one complete HTML code block.'
  },
  {
    name: 'Ollama', type: 'Local model', url: 'https://ollama.com/',
    cost: 'Local inference uses your hardware. Cloud usage has separate pricing.', plans: 'https://ollama.com/pricing',
    use: 'Select a local coding model in Ollama. Paste the brief, save the code as game.html in a plain text editor and open it in a browser.',
    deliver: 'Keep the code compact and offline. Return a single complete HTML code block.'
  },
  {
    name: 'Other tool', type: 'Other', url: '',
    use: 'Paste the brief into your assistant. Save the HTML as game.html or ask for a turn-by-turn version in chat.',
    deliver: 'Provide a single HTML file. If you cannot generate code, run a turn-based version in chat.'
  }
]

export const picker = document.querySelector('#tool')
export function selectedTool() {
  return tools.find(tool => tool.name === picker.value) || tools[0]
}

for (const tool of tools) {
  picker.add(new Option(tool.name, tool.name))
}
picker.value = localStorage.getItem('2027/tool') || 'ChatGPT'
if (!picker.value) picker.selectedIndex = 0
picker.addEventListener('change', () => {
  localStorage.setItem('2027/tool', picker.value)
})

export function listTools(container) {
  for (const tool of tools.filter(item => item.url)) {
    const row = document.createElement('tr')
    row.innerHTML = `<th scope="row"><a href="${tool.url}" target="_blank" rel="noopener">${tool.name} ↗</a></th>
      <td>${tool.type}</td><td>${tool.cost} <a href="${tool.plans}" target="_blank" rel="noopener">Details</a></td>`
    container.append(row)
  }
}
