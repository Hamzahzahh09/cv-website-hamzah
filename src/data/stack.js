const stack = [
  { id: 1, name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', proficiency: 95, category: 'Frontend', experience: 'Active', description: 'Core library for building user interfaces.', relatedIds: [2, 5, 13] },
  { id: 2, name: 'Next.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', proficiency: 90, category: 'Framework', experience: 'Active', description: 'React framework for production and SSR.', relatedIds: [1, 5] },
  { id: 3, name: 'Vue.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', proficiency: 85, category: 'Frontend', experience: 'Active', description: 'Progressive JavaScript framework.', relatedIds: [5] },
  { id: 4, name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', proficiency: 88, category: 'Backend', experience: 'Active', description: 'JavaScript runtime built on Chrome\'s V8.', relatedIds: [5, 8, 9, 10] },
  { id: 5, name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', proficiency: 92, category: 'Language', experience: 'Active', description: 'Typed superset of JavaScript.', relatedIds: [1, 2, 3, 4] },
  { id: 6, name: 'Laravel', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg', proficiency: 80, category: 'Backend', experience: 'Past/Active', description: 'PHP web application framework.', relatedIds: [8] },
  { id: 7, name: 'PostgreSQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', proficiency: 85, category: 'Database', experience: 'Active', description: 'Open source relational database.', relatedIds: [4, 6] },
  { id: 8, name: 'MongoDB', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', proficiency: 82, category: 'Database', experience: 'Active', description: 'NoSQL document database.', relatedIds: [4] },
  { id: 9, name: 'Redis', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', proficiency: 75, category: 'Cache', experience: 'Active', description: 'In-memory data structure store.', relatedIds: [4, 6] },
  { id: 10, name: 'Docker', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', proficiency: 80, category: 'DevOps', experience: 'Active', description: 'Platform for developing and running apps.', relatedIds: [7, 8, 9] },
  { id: 11, name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', proficiency: 95, category: 'Tools', experience: 'Active', description: 'Distributed version control system.', relatedIds: [] },
  { id: 12, name: 'Figma', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', proficiency: 88, category: 'Design', experience: 'Active', description: 'Collaborative interface design tool.', relatedIds: [1, 3] },
]

export default stack
