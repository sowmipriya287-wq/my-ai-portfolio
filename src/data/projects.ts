import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'aion-assistant',
    title: 'AION Agent Framework',
    description: 'Orchestrating concurrent asynchronous websocket streams to host low-latency voice synthesis pipelines—binding client context parameters directly to OpenAI real-time agent loops.',
    technologies: ['React 19 Server API', 'WebSocket Loops', 'Web Audio API Context', 'OpenAI Realtime'],
    imageUrl: '/images/project1.webp',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    id: 'neural-chip',
    title: 'Neural Core Router',
    description: 'Accelerating logic chip simulation vectors via GPU-accelerated HTML5 Canvas contexts—modelling complex gate transitions and logic-path packet routing.',
    technologies: ['HTML5 Canvas Context', 'GPU Acceleration', 'Tailwind CSS v4', 'TypeScript Strict'],
    imageUrl: '/images/project2.webp',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    id: 'semantic-synapse',
    title: 'Semantic Memory Index',
    description: 'Structuring distributed vector indexing layers utilizing Pinecone dimensional coordinates, compiling LangChain agent graphs, and securing multi-node transactional checkpoints.',
    technologies: ['Node.js Cluster', 'Pinecone Vector DB', 'LangChain Core Graph', 'Python Microservice'],
    imageUrl: '/images/project3.webp',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  }
];
