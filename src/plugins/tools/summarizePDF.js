const axios = require('axios');
const pdf = require('pdf-parse');
const { spawn } = require('child_process');

function queryOllama(prompt) {
  return new Promise((resolve, reject) => {
    const proc = spawn('ollama', ['predict', '3', '--json'], { stdio: ['pipe','pipe','pipe'] });
    let output = '';

    proc.stdout.on('data', data => { output += data.toString(); });
    proc.stderr.on('data', err => console.error(err.toString()));

    proc.on('close', code => {
      try {
        const result = JSON.parse(output);
        resolve(result?.output ?? '');
      } catch(e) { reject(e); }
    });

    proc.stdin.write(JSON.stringify({ prompt }));
    proc.stdin.end();
  });
}

module.exports = {
  name: "summarizePDF",
  description: "Summarizes a PDF document using local Ollama 3 70B",
  handler: async ({ url }) => {
    if(!url) throw new Error("Missing URL");

    // Download PDF
    const resp = await axios.get(url, { responseType: 'arraybuffer' });
    const data = await pdf(resp.data);
    const text = data.text.slice(0, 5000); // slice if too long

    // Prompt LLM
    const prompt = `Summarize this PDF content in 3-5 sentences:\n\n${text}`;
    const summary = await queryOllama(prompt);

    return { summary };
  }
};
