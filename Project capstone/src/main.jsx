import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

document.title = 'Credit-Risk Scorecard with Explainability and Fairness';
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>);
setTimeout(() => document.querySelectorAll('.page-intro h2').forEach((heading) => { if (heading.textContent === 'Good morning, Alex.') heading.textContent = 'Good morning, Prasanna.'; }), 0);
const normalizeCurrency = () => { const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let node; while (node = walker.nextNode()) if (node.nodeValue.includes('$')) node.nodeValue = node.nodeValue.replaceAll('$ 6,420', '₹75,000').replaceAll('$6,420', '₹75,000').replaceAll('$ 24,000', '₹8,50,000').replaceAll('$24,000', '₹8,50,000').replaceAll('$ 1,150', '₹18,500').replaceAll('$1,150', '₹18,500').replaceAll('$', '₹'); document.querySelectorAll('input[placeholder]').forEach((input) => { if (input.placeholder.includes('$')) input.placeholder = input.placeholder.replaceAll('$ 6,420', '₹75,000').replaceAll('$ 24,000', '₹8,50,000').replaceAll('$ 1,150', '₹18,500').replaceAll('$', '₹'); }); };
new MutationObserver(normalizeCurrency).observe(document.getElementById('root'), { childList: true, subtree: true, characterData: true });
setTimeout(normalizeCurrency, 0);
