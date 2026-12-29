export const projects = [
  {
    slug: 'pantrypal',
    name: 'PantryPal',
    field: 'Retail software',
    repo: 'qr-pantry-pro',
    stack: 'React, TypeScript, FastAPI, PostgreSQL, Docker Compose, Nginx',
    summary: 'Inventory, expiry dates and checkout for a shop with more than one till.',
    sections: [],
  },
  {
    slug: 'aws',
    name: 'PantryPal on AWS',
    field: 'Cloud infrastructure',
    stack: 'Docker, Amazon ECR, EKS, EC2, Kubernetes, CloudFront',
    summary: 'How an earlier version of PantryPal went from a Docker image to an HTTPS endpoint.',
    sections: [
      [
        'Two versions of the same project',
        'For my Cloud Automation Tools coursework, I deployed the React and Express version of PantryPal. The current repository uses FastAPI. I run that version locally with Docker Compose.',
      ],
      [
        'Matching the image to the machine',
        'The EKS cluster used an ARM-based EC2 worker. I built a Linux ARM64 image and pushed it to a private ECR repository. Kubernetes pulled the image into a pod. A Deployment managed the pod and a Service exposed it through a load balancer.',
      ],
      [
        'A successful request and a blank screen',
        'The page returned HTTP 200. I could fetch the scripts and styles with curl, but Chrome couldn’t load them. The Content Security Policy included the upgrade-insecure-requests directive. Chrome was trying HTTPS against a load balancer that only listened on HTTP.',
      ],
      [
        'Where HTTPS belongs',
        'I put CloudFront in front of the load balancer. The browser could now fetch the page and its assets over HTTPS. CloudFront forwarded requests to the HTTP origin, so the fix didn’t require rebuilding the image.',
      ],
      [
        'What this deployment showed me',
        'The browser connection and the origin connection are separate. If I were running this beyond a class exercise, I’d secure the origin connection too.',
      ],
    ],
  },
  {
    slug: 'research-paper-assistant',
    name: 'ResearchPaper Assistant',
    field: 'Document retrieval',
    repo: 'ResearchPaper_Assistant',
    stack: 'Next.js, FastAPI, Sentence-Transformers, ChromaDB, Ollama',
    summary: 'Upload an academic paper and ask questions about it using a local language model.',
    sections: [
      [
        'The problem',
        'I wanted to ask a narrow question about a long paper and check the answer against the original text. I built an upload and query flow that keeps inference local.',
      ],
      [
        'From PDF to passages',
        'A reader uploads a PDF in Next.js. The Python backend extracts the text, splits it into passages and uses Sentence-Transformers to turn those passages into vectors. ChromaDB stores them for search.',
      ],
      [
        'What gets sent to the model',
        'FastAPI takes a question and searches for passages with similar embeddings. Those passages give Mistral, running locally through Ollama, context for its answer.',
      ],
      [
        'Where to check an answer',
        'A fluent answer can still miss a qualification from the paper. The first thing I’d inspect is the retrieved text. If the relevant paragraph is missing, rewriting the prompt won’t bring it back.',
      ],
      [
        'A test I\u2019d add',
        'I\u2019d pair each question with a known passage and log its rank before calling Mistral. That would separate retrieval failures from answers that misread the right passage.',
      ],
    ],
  },
  {
    slug: 'banking',
    name: 'Banking Grievance and Awareness System',
    field: 'Public information',
    repo: 'bank_awareness_project',
    stack: 'React, TypeScript, Express, Google Cloud Translation',
    summary: 'A directory, circulars and email templates for people writing to their bank.',
    sections: [
      [
        'Project scope',
        'I worked on a React guide that brings the bank directory, circulars and drafting tools into one workflow. The goal was to help someone find the right contact and draft a complaint in one place.',
      ],
      [
        'Starting with the issue',
        'Someone writing to a bank needs to know which issue applies, where to send a message and what to include. The guide groups common issues and circulars so readers can look up the relevant information.',
      ],
      [
        'Writing to the bank',
        'Readers can find the bank in the directory and use a complaint email template as a starting point. They review the draft and send it from their own email account.',
      ],
      [
        'Language support',
        'The React and TypeScript client uses an Express route for translation. That keeps the Google Cloud Translation integration on the server.',
      ],
      [
        'Checking a translation',
        'I\u2019d compare the selected template with the request payload, then inspect the response before rendering it. A useful next step would be a side-by-side review of the translated text and the original, especially around amounts and dates.',
      ],
    ],
  },
  {
    slug: 'nfcorpus',
    name: 'Medical search on NFCorpus',
    field: 'Information retrieval',
    repo: 'nf-corpus',
    stack: 'Python, Sentence-Transformers, Streamlit, BM25',
    summary: 'Comparing keyword and semantic search across 3,633 medical documents.',
    sections: [
      [
        'The question',
        'Would combining a literal keyword match with semantic search make medical documents easier to find? I built a comparison using a common test set and a Streamlit interface.',
      ],
      [
        'Two ways to find a document',
        'BM25 rewards matching words. Dense retrieval uses embeddings, so a passage can rank highly even when its wording differs from the query. I combined their rankings with reciprocal rank fusion.',
      ],
      [
        'Why use rank?',
        'The raw scores come from different calculations. Reciprocal rank fusion works with each document’s position in the two lists, so I didn’t have to make their scores comparable.',
      ],
      [
        'What I measured',
        'Across 323 test queries, the rank fusion model in the chart scored 0.3437 on nDCG@10 with query expansion and 0.3520 without it. This metric gives more weight to relevant documents near the top of the results. Adding medical synonyms lowered the score on this test set.',
      ],
      [
        'Following up on the score drop',
        'I\u2019d sort queries by the change in rank of the first relevant document. For the largest drops I\u2019d compare the added terms with the original query to look for a change in meaning.',
      ],
    ],
  },
  {
    slug: 'fraud-detection',
    name: 'GANs for fraudulent transaction detection',
    field: 'Academic research',
    stack: 'Generative adversarial networks, graph learning, temporal modelling',
    summary:
      'A research study on learning from rare fraud examples without pooling banks’ raw transactions.',
    sections: [
      [
        'Research scope',
        'My contribution was to study how synthetic examples and local training could work together when banks cannot share transaction histories. I used simulated institutions to explore the idea.',
      ],
      [
        'When the examples are scarce',
        'Fraudulent payments account for a small share of transactions. A model that calls every payment legitimate can look accurate while missing every fraud case.',
      ],
      [
        'The approach I studied',
        'The academic project explores generating synthetic examples of the minority class with a GAN. It also considers the links between users and merchants, and how those relationships change over time.',
      ],
      [
        'A simulated banking setting',
        'The study splits a dataset to represent separate banks. The federated approach shares model updates while keeping records local to each partition. That setup lets me study the effect of keeping records separate.',
      ],
      [
        'How to judge the result',
        'Recall asks how much fraud the model catches. Precision asks how many alerts turn out to be fraud. Looking at both makes the cost of false alarms visible.',
      ],
      [
        'A check for misleading results',
        'I\u2019d split records by time before generating synthetic examples, then test only on later, real records. Comparing that result with a model trained without synthetic data would help isolate the effect of the GAN.',
      ],
    ],
  },
]
