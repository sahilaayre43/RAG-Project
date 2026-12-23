# 📚 NovaByte RAG Policy Assistant

An AI-powered policy assistant built with **Node.js**, **LangChain**, **Pinecone**, and **Groq**.

It reads the NovaByte company policy PDF and answers employee questions using relevant document context instead of relying only on the model's general knowledge.

## 🎯 Why I Built This

I wanted to move beyond basic prompts and understand how a complete Generative AI application works in practice.

This project helped me learn how to:

- Load and process real PDF documents
- Split text into meaningful chunks
- Create and store embeddings
- Search vectors using semantic similarity
- Ground LLM responses in retrieved context
- Reduce hallucinations when the answer is not available
- Debug the complete RAG data pipeline

## 🧠 What I Learned

During the project and my Generative AI course, I gained hands-on experience with:

- **Generative AI fundamentals:** tokens, transformers, sampling, and next-token prediction
- **LLM APIs:** using Groq for fast cloud inference
- **LangChain:** building application flows and invoking language models
- **Prompt engineering:** writing clear instructions and limiting answers to source context
- **Context and token management:** understanding context window limits and their effect on responses
- **Embeddings:** converting text into numerical representations
- **Vector databases:** storing and searching document vectors in Pinecone
- **RAG:** combining document retrieval with an LLM to produce grounded answers

## 🔄 How It Works

1. `src/ingest.js` loads `data/company-policy.pdf`.
2. The PDF content is split into overlapping chunks.
3. Pinecone embeddings convert chunks into vectors.
4. Pinecone stores and retrieves the most relevant chunks.
5. Groq generates an answer using only the retrieved context.
6. `src/ask.js` prints the generated answer in the terminal.

If the answer is not present in the retrieved context, the application is prompted to respond with "I don't know."

## 🛠️ Tech Stack

- Node.js
- LangChain
- Pinecone
- Groq
- PDF parsing

## 📁 Project Structure

```text
rag-project/
├── data/
│   └── company-policy.pdf
├── src/
│   ├── ask.js
│   ├── createIndex.js
│   ├── ingest.js
│   ├── llm.js
│   └── pinecone.js
├── package.json
└── README.md
```

## ✅ Prerequisites

- Node.js 18 or later
- A Pinecone account and API key
- A Groq account and API key

## 🚀 Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PINECONE_API_KEY=your_pinecone_api_key
   GROQ_API_KEY=your_groq_api_key
   ```

3. Create the Pinecone index:

   ```bash
   node src/createIndex.js
   ```

4. Load the policy document into Pinecone:

   ```bash
   node src/ingest.js
   ```

5. Ask the configured question:

   ```bash
   npm start
   ```

## 💬 Example

The current example asks:

```text
How many unused leaves can a NovaByte employee carry forward?
```

The application retrieves the relevant policy sections and generates an answer based only on that context.

## ⚙️ Configuration

The Pinecone configuration is defined in `src/pinecone.js`:

- Index: `company-policy`
- Namespace: `novabyte-policy`
- Embedding model: `multilingual-e5-large`
- Similarity metric: cosine

The LLM configuration is defined in `src/llm.js`.

## 🔮 Future Improvements
git push -u origin master
- Add an interactive terminal or web interface
- Accept questions dynamically
- Add source citations to answers
- Evaluate retrieval quality
- Add automated tests
- Support multiple PDF documents
