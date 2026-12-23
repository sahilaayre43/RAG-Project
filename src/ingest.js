import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex, namespace } from "./pinecone.js";

const loader = new PDFLoader("data/company-policy.pdf");
console.log("Loading policy PDF...");

const docs = await loader.load();
console.log(`Loaded ${docs.length} PDF pages.`);
console.dir(docs, { depth: null });

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

const chunks = await splitter.splitDocuments(docs);
console.log(`Created ${chunks.length} text chunks.`);
console.dir(chunks, { depth: null });

console.log("Storing chunks in Pinecone...");
await PineconeStore.fromDocuments(chunks, embeddings, { pineconeIndex, namespace });
console.log("Ingestion complete. Chunks are stored in Pinecone.");
