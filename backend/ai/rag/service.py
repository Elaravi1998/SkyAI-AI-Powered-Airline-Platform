import os
import glob
import math
import re
from collections import Counter
from django.conf import settings

class RAGService:
    def __init__(self, doc_dir=None):
        if doc_dir is None:
            doc_dir = os.path.join(settings.BASE_DIR, 'ai', 'rag', 'documents')
        self.doc_dir = doc_dir
        self.chunks = []
        self.load_and_chunk_documents()

    def _clean_text(self, text):
        return re.sub(r'\s+', ' ', text).strip()

    def _tokenize(self, text):
        words = re.findall(r'\w+', text.lower())
        return [w for w in words if len(w) > 2]

    def load_and_chunk_documents(self):
        self.chunks = []
        if not os.path.exists(self.doc_dir):
            return

        files = glob.glob(os.path.join(self.doc_dir, '*.md')) + glob.glob(os.path.join(self.doc_dir, '*.txt'))
        for filepath in files:
            filename = os.path.basename(filepath)
            doc_title = filename.replace('.md', '').replace('.txt', '').replace('_', ' ').title()
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # Extract major sections or paragraphs
            sections = content.split('\n\n')
            for sec in sections:
                cleaned = self._clean_text(sec)
                if len(cleaned) > 30:
                    self.chunks.append({
                        'doc_title': doc_title,
                        'filename': filename,
                        'content': cleaned,
                        'tokens': self._tokenize(cleaned)
                    })

    def search_similar(self, query, top_k=3):
        query_tokens = self._tokenize(query)
        if not query_tokens or not self.chunks:
            return []

        query_counts = Counter(query_tokens)
        results = []

        for chunk in self.chunks:
            chunk_counts = Counter(chunk['tokens'])
            # Cosine similarity on word frequency
            common = set(query_counts.keys()) & set(chunk_counts.keys())
            if not common:
                score = 0.0
            else:
                dot_product = sum(query_counts[w] * chunk_counts[w] for w in common)
                mag_q = math.sqrt(sum(v ** 2 for v in query_counts.values()))
                mag_c = math.sqrt(sum(v ** 2 for v in chunk_counts.values()))
                score = dot_product / (mag_q * mag_c) if (mag_q * mag_c) > 0 else 0.0

            # Boost score if keywords match exact header patterns
            for qt in query_tokens:
                if qt in chunk['doc_title'].lower():
                    score += 0.2

            if score > 0.05:
                results.append((score, chunk))

        results.sort(key=lambda x: x[0], reverse=True)
        return [item[1] for item in results[:top_k]]

    def generate_response(self, query, conversation_id=None):
        relevant_chunks = self.search_similar(query, top_k=3)
        sources = list(set([c['doc_title'] for c in relevant_chunks]))

        api_key = getattr(settings, 'OPENAI_API_KEY', '')
        if api_key:
            try:
                import requests
                context_str = "\n---\n".join([f"Source ({c['doc_title']}): {c['content']}" for c in relevant_chunks])
                prompt = (
                    f"You are the Lufthansa AI Travel Assistant. Answer the user's question accurately using ONLY "
                    f"the official airline policy context below. If the context does not contain the answer, say "
                    f"'I could not find information about that in the airline policy knowledge base.'\n\n"
                    f"CONTEXT:\n{context_str}\n\n"
                    f"USER QUESTION: {query}\n\n"
                    f"ANSWER:"
                )
                headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
                payload = {
                    "model": getattr(settings, 'AI_MODEL', 'gpt-3.5-turbo'),
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.2
                }
                res = requests.post("https://api.openai.com/v1/chat/completions", json=payload, headers=headers, timeout=8)
                if res.status_code == 200:
                    answer = res.json()['choices'][0]['message']['content'].strip()
                    return {"response": answer, "sources": sources, "conversation_id": conversation_id or "session-1"}
            except Exception:
                pass  # Fallback to local grounded RAG synthesizer if LLM API fails or times out

        # Grounded Fallback RAG Engine
        if not relevant_chunks:
            answer = "I'm sorry, I couldn't find specific details regarding your query in the airline policy documents. Please contact our 24/7 customer service desk for further assistance."
        else:
            combined_facts = " ".join([c['content'] for c in relevant_chunks])
            answer = f"Based on our official travel policies:\n\n{combined_facts}\n\nIf you have further questions regarding your specific ticket, please check your booking details or contact our support team."

        return {
            "response": answer,
            "sources": sources,
            "conversation_id": conversation_id or "session-1"
        }
