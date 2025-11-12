const fs = require('fs').promises;
const path = require('path');
const { Configuration, OpenAIApi } = require('openai');

class ChatService {
  constructor() {
    this.faqData = null;
    this.openai = null;
    this.initOpenAI();
  }

  initOpenAI() {
    const configuration = new Configuration({
      apiKey: process.env.OPENAI_API_KEY || 'your-api-key',
    });
    this.openai = new OpenAIApi(configuration);
  }

  async loadFAQ() {
    if (this.faqData) return this.faqData;
    
    const faqPath = path.join(__dirname, '..', 'data', 'faq.json');
    const data = await fs.readFile(faqPath, 'utf8');
    this.faqData = JSON.parse(data);
    return this.faqData;
  }

  async findMatchingQuestion(query, lang = 'vi') {
    const faq = await this.loadFAQ();
    const questions = faq[lang].common_questions;

    // Tìm câu hỏi phù hợp nhất
    let bestMatch = null;
    let highestScore = 0;

    for (const qa of questions) {
      const score = this.calculateSimilarity(query.toLowerCase(), qa.q.toLowerCase());
      if (score > highestScore && score > 0.6) { // Ngưỡng tương đồng 60%
        highestScore = score;
        bestMatch = qa;
      }
    }

    return bestMatch;
  }

  calculateSimilarity(str1, str2) {
    // Thuật toán Levenshtein distance đơn giản
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = Array(len1 + 1).fill().map(() => Array(len2 + 1).fill(0));

    for (let i = 0; i <= len1; i++) matrix[i][0] = i;
    for (let j = 0; j <= len2; j++) matrix[0][j] = j;

    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }

    const distance = matrix[len1][len2];
    const maxLength = Math.max(len1, len2);
    return 1 - distance / maxLength;
  }

  async generateAIResponse(query, lang = 'vi') {
    try {
      const response = await this.openai.createCompletion({
        model: "text-davinci-003",
        prompt: `You are a helpful medical assistant at Health+ clinic. Answer the following question in ${lang === 'vi' ? 'Vietnamese' : 'English'}:\n\nQ: ${query}\n\nA:`,
        max_tokens: 200,
        temperature: 0.7,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0,
      });

      return response.data.choices[0].text.trim();
    } catch (error) {
      console.error('OpenAI API Error:', error);
      const faq = await this.loadFAQ();
      return faq[lang].default_response;
    }
  }

  async processMessage(message, lang = 'vi') {
    const faq = await this.loadFAQ();

    // Kiểm tra xem có phải lời chào không
    if (this.isGreeting(message)) {
      return faq[lang].greeting;
    }

    // Kiểm tra xem có phải lời tạm biệt không
    if (this.isFarewell(message)) {
      return faq[lang].farewell;
    }

    // Tìm câu hỏi trong FAQ
    const matchingQuestion = await this.findMatchingQuestion(message, lang);
    if (matchingQuestion) {
      return matchingQuestion.a;
    }

    // Nếu không tìm thấy câu trả lời trong FAQ, sử dụng AI
    return this.generateAIResponse(message, lang);
  }

  isGreeting(message) {
    const greetings = {
      vi: ['xin chào', 'chào', 'hi', 'hello', 'hey', 'alo'],
      en: ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening']
    };

    const loweredMessage = message.toLowerCase();
    return greetings.vi.some(g => loweredMessage.includes(g)) || 
           greetings.en.some(g => loweredMessage.includes(g));
  }

  isFarewell(message) {
    const farewells = {
      vi: ['tạm biệt', 'bye', 'goodbye', 'bai', 'hẹn gặp lại'],
      en: ['bye', 'goodbye', 'see you', 'farewell', 'take care']
    };

    const loweredMessage = message.toLowerCase();
    return farewells.vi.some(f => loweredMessage.includes(f)) || 
           farewells.en.some(f => loweredMessage.includes(f));
  }
}

module.exports = new ChatService();