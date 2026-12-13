import React from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import Carousel from '../components/Carousel';
import generativeAiCertImg from '../components/images/Generative AI Certificate.png';
import aiPractitionerCertImg from '../components/images/AI Practitioner Certificate.png';
import supervisedMlCertImg from '../components/images/Supervised ML Certificate.png';
import azureMlCertImg from '../components/images/Microsoft Azure ML Certificate.png';
import ragAiCertImg from '../components/images/Fundamentals of AI Agents RAG Certificate.png';
import advancedAlgorithmsCertImg from '../components/images/Advanced Learning Algorithms Certificate.png';
import exploringAiCertImg from '../components/images/Exploring Artificial Intelligence Certificate.png';

/* ─── Certificate Data ─── */
const certificates = [
  {
    title: 'Exploring Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Dec 2026',
    description:
      'An introduction to types of artificial intelligence, enabling technologies, and applications across industries.',
    certificate: '/certificates/exploring-artificial-intelligence-ibm-skillsbuild.pdf',
    image: exploringAiCertImg,
  },
  {
    title: 'Fundamentals of AI Agents Using RAG and LangChain',
    issuer: 'IBM · Coursera',
    date: 'Sep 2026',
    description:
      'Connecting language models to external sources with retrieval-augmented generation and LangChain.',
    verify: 'https://coursera.org/verify/47HM8XRRY4FK',
    certificate: '/certificates/fundamentals-ai-agents-rag-langchain-ibm-coursera.pdf',
    image: ragAiCertImg,
  },
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI · Stanford Online',
    date: 'Sep 2026',
    description:
      'Covers neural networks, model training and evaluation, decision trees, and ensemble methods.',
    verify: 'https://coursera.org/verify/YZBDKDV5VOGO',
    certificate: '/certificates/advanced-learning-algorithms-deeplearning-stanford.pdf',
    image: advancedAlgorithmsCertImg,
  },
  {
    title: 'Create Machine Learning Models in Microsoft Azure',
    issuer: 'Microsoft · Coursera',
    date: 'Jul 2026',
    description:
      'Preparing data and evaluating regression, classification, and clustering models in Azure Machine Learning.',
    verify: 'https://coursera.org/verify/TVKJSA0LOQF7',
    certificate: '/certificates/create-ml-models-azure-microsoft-coursera.pdf',
    image: azureMlCertImg,
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI · Stanford',
    date: 'Jul 2026',
    description:
      'Linear and logistic regression, gradient descent, and classification with NumPy and scikit-learn.',
    verify: 'https://coursera.org/verify/UOFG0DWLETJ3',
    certificate: '/certificates/supervised-ml-deeplearning-stanford.pdf',
    image: supervisedMlCertImg,
  },
  {
    title: 'Generative AI Essentials: Using LLMs to Work with Data',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 2026',
    description: 'Using large language models to organize, transform, and analyze data.',
    verify: 'https://www.credly.com/go/ZGp0xc54',
    certificate: '/certificates/generative-ai-essentials-ibm-skillsbuild.pdf',
    image: generativeAiCertImg,
  },
  {
    title: 'AI Practitioner: Ready to use AI',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 2026',
    credentialId: 'PLAN-BA0D92BE45DD',
    description:
      'Choosing AI tools for everyday tasks and recognizing the limits and risks of their outputs.',
    certificate: '/certificates/ai-practitioner-ibm-skillsbuild.pdf',
    image: aiPractitionerCertImg,
  },
];

export default function Certificates({ all = false }) {
  return (
    <section id="certificates" className="section certificates">
      <div className="wrap">
        <h2>
          Certificates<span>.</span>
        </h2>
        <Carousel label="Certificates">
          {(all ? certificates : [certificates[1], certificates[2], certificates[3]]).map((cert) => (
            <article className="certificate" key={cert.title}>
              <a href={cert.certificate} target="_blank" rel="noreferrer" className="cert-preview">
                <img src={cert.image} alt={cert.title + ' certificate'} loading="lazy" decoding="async" />
              </a>
              <div>
                <p className="eyebrow">
                  {cert.issuer} · {cert.date}
                </p>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
                {cert.credentialId && <p className="stack">{cert.credentialId}</p>}
                <div className="inline-links">
                  <a href={cert.certificate} target="_blank" rel="noreferrer">
                    View certificate <ArrowUpRight />
                  </a>
                  {cert.verify && (
                    <a href={cert.verify} target="_blank" rel="noreferrer">
                      Verify <BadgeCheck />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Carousel>
        {!all && (
          <a className="text-link" href="/archive/certificates/">
            All certificates →
          </a>
        )}
      </div>
    </section>
  );
}
