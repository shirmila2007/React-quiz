import React from 'react'
import { create } from 'zustand'

export const  Data=create((set)=>({
   questions:[{q:"What is Artificial Intelligence (AI)?",a:"The study of human emotions",b:"The simulation of human intelligence in machines",c:"A programming language",d:"The hardware used for computation",ans:"b"},
    {q:"Which of the following is a branch of Artificial Intelligence?",a:"Data structures",b:"Machine Learning",c:"Computer networks",d:"Operating systems",ans:"b"},
    {q:"Who is known as the father of Artificial Intelligence?",a:"Alan Turing",b:"John McCarthy",c:"Geoffrey Hinton",d:"Andrew Ng",ans:"b"},
    {q:"Which test is used to determine a machine’s ability to exhibit intelligent behavior equivalent to a human?",a:"IQ Test",b:"Turing Test",c:"Voight-Kampff Test",d:"Machine Learning Test",ans:"b"},
    {q:"Which of the following is NOT a type of AI?",a:"Narrow AI",b:"General AI",c:"Super AI",d:"Subconscious AI",ans:"d"},
    {q:"Which programming language is most commonly used for AI development?",a:"C++",b:"Java",c:"Python",d:"HTML",ans:"c"},
    {q:"Machine Learning is a subset of:",a:"Artificial Intelligence",b:"Deep Learning",c:"Robotics",d:"Neural Networks",ans:"a"},
    {q:"Which of the following algorithms is used in supervised learning?",a:"K-Means Clustering",b:"Decision Trees",c:"Apriori Algorithm",d:"Autoencoders",ans:"b"},
    {q:"Which component of AI enables computers to understand and process human language?",a:"Robotics",b:"NLP (Natural Language Processing)",c:"Computer Vision",d:"Neural Networks",ans:"b"},
    {q:"What is the main goal of AI?",a:"To replace humans",b:"To make computers perform tasks requiring human intelligence",c:"To create robots only",d:"To increase computer speed",ans:"b"},
    {q:"Deep Learning primarily uses which model?",a:"Rule-based systems",b:"Neural networks",c:"Decision trees",d:"Genetic algorithms",ans:"b"},
    {q:"In AI, the term ‘agent’ refers to:",a:"A human user",b:"A software entity that perceives and acts upon its environment",c:"A database system",d:"A computer hardware component",ans:"b"},
    {q:"Which of these is an application of AI in healthcare?",a:"Chatbots for patient support",b:"Disease diagnosis using image recognition",c:"Predictive analysis for treatment plans",d:"All of the above",ans:"d"},
    {q:"Which of the following best describes reinforcement learning?",a:"Learning from labeled data",b:"Learning by interacting with an environment to maximize rewards",c:"Learning without data",d:"Learning through supervision",ans:"b"},
    {q:"Which of these is an example of a computer vision task?",a:"Text summarization",b:"Speech recognition",c:"Image classification",d:"Sentiment analysis",ans:"c"},
    {q:"What is a perceptron in AI?",a:"A hardware component",b:"A single-layer neural network model",c:"A clustering algorithm",d:"A type of dataset",ans:"b"},
    {q:"Which company developed the AI model “ChatGPT”?",a:"Google",b:"Microsoft",c:"OpenAI",d:"Meta",ans:"c"},
    {q:"Which term refers to the situation when an AI model performs well on training data but poorly on unseen data?",a:"Overfitting",b:"Underfitting",c:"Bias",d:"Regularization",ans:"a"},
    {q:"Which AI concept involves systems that can explain their reasoning and decisions?",a:"Explainable AI (XAI)",b:"Deep Learning",c:"Reactive AI",d:"Cognitive AI",ans:"a"},
    {q:"What is the full form of NLP in AI?",a:"Natural Learning Program",b:"Neural Language Processing",c:"Natural Language Processing",d:"Network Logic Processing",ans:"c"}
  ],
  user: null,
setUser: (name) => set({ user: name }),
  current:0,
  score:0,
  selected:null,
  selectanswer:(option)=>set((state)=>{
    const currentq=state.questions[state.current];
    const iscorrect=option===currentq.ans;
    
    return{
      selected: option,
      score: iscorrect ? state.score +1 : state.score
    };  
  }),
  nextquestion: ()=>
    set((state)=>({
      current:state.current+1,
      selected:null
    }))
}));
