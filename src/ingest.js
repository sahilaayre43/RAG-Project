import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex, namespace } from "./pinecone.js";

const loader = new PDFLoader("data/company-policy.pdf");
const docs = await loader.load();

//console.log("Loaded documents:", docs);

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

const chunks = await splitter.splitDocuments(docs);
console.log("chunks created:", chunks);

await PineconeStore.fromDocuments( chunks, embeddings, { pineconeIndex, namespace })

console.log("all data stored in vector DB")